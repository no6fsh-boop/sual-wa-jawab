package com.sualwajawab.tv;

import android.app.Activity;
import android.app.AlertDialog;
import android.content.Intent;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.provider.Settings;
import android.text.InputType;
import android.view.KeyEvent;
import android.view.View;
import android.view.WindowManager;
import android.view.inputmethod.EditorInfo;
import android.view.inputmethod.InputMethodManager;
import android.webkit.JavascriptInterface;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.EditText;

import androidx.core.content.FileProvider;

import org.json.JSONObject;

import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;

/** Full-screen WebView host for the game.
 *  The remote's arrows and OK are handled here and sent to the page as tvKey(...), so the
 *  WebView's own focus handling never interferes. Back and Play/Pause go to tvBack()/tvPause().
 *  The page can open the TV keyboard (Android.prompt) and download+install updates (Android.update). */
public class MainActivity extends Activity {
    private WebView web;
    private boolean dialogOpen = false;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        web = new WebView(this);
        web.setBackgroundColor(Color.parseColor("#1a2042"));
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(true);
        s.setAllowUniversalAccessFromFileURLs(true);
        web.setWebViewClient(new WebViewClient());
        web.addJavascriptInterface(new Bridge(), "Android");
        web.setFocusable(true);
        web.setFocusableInTouchMode(true);
        setContentView(web);
        hideSystemUi();
        web.loadUrl("file:///android_asset/index.html");
        web.requestFocus();
    }

    private void hideSystemUi() {
        web.setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_FULLSCREEN
                | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN);
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) hideSystemUi();
    }

    private void js(String code) { web.post(() -> web.evaluateJavascript(code, null)); }

    private static String q(String v) { return JSONObject.quote(v == null ? "" : v); }

    @Override
    public boolean dispatchKeyEvent(KeyEvent e) {
        if (dialogOpen) return super.dispatchKeyEvent(e);
        int k = e.getKeyCode();
        boolean down = e.getAction() == KeyEvent.ACTION_DOWN;
        String dir = null;
        switch (k) {
            case KeyEvent.KEYCODE_DPAD_UP: dir = "up"; break;
            case KeyEvent.KEYCODE_DPAD_DOWN: dir = "down"; break;
            case KeyEvent.KEYCODE_DPAD_LEFT: dir = "left"; break;
            case KeyEvent.KEYCODE_DPAD_RIGHT: dir = "right"; break;
            case KeyEvent.KEYCODE_DPAD_CENTER:
            case KeyEvent.KEYCODE_ENTER:
            case KeyEvent.KEYCODE_NUMPAD_ENTER:
            case KeyEvent.KEYCODE_BUTTON_A:
                if (down && e.getRepeatCount() == 0) js("window.tvKey&&window.tvKey('ok')");
                return true;
        }
        if (dir != null) {
            if (down) js("window.tvKey&&window.tvKey('" + dir + "')");
            return true;
        }
        if (k == KeyEvent.KEYCODE_BACK || k == KeyEvent.KEYCODE_ESCAPE) {
            if (e.getAction() == KeyEvent.ACTION_UP) {
                web.evaluateJavascript("window.tvBack?String(window.tvBack()):'false'", v -> {
                    if (v == null || !v.contains("true")) finish();
                });
            }
            return true;
        }
        if (k == KeyEvent.KEYCODE_MEDIA_PLAY_PAUSE || k == KeyEvent.KEYCODE_MEDIA_PLAY || k == KeyEvent.KEYCODE_MEDIA_PAUSE) {
            if (e.getAction() == KeyEvent.ACTION_UP) js("window.tvPause&&window.tvPause()");
            return true;
        }
        return super.dispatchKeyEvent(e);
    }

    @Override
    protected void onPause() { super.onPause(); js("window.tvPause&&window.tvPause()"); }

    @Override
    protected void onResume() { super.onResume(); js("window.tvResumeApp&&window.tvResumeApp()"); }

    private class Bridge {
        @JavascriptInterface
        public int version() {
            try { return getPackageManager().getPackageInfo(getPackageName(), 0).versionCode; }
            catch (Exception ex) { return 0; }
        }

        /** Shows a text box with the TV's own keyboard (supports voice and the phone remote). */
        @JavascriptInterface
        public void prompt(final String title, final String value) {
            runOnUiThread(() -> {
                final EditText in = new EditText(MainActivity.this);
                in.setText(value);
                in.setSelection(in.getText().length());
                in.setSingleLine(true);
                in.setInputType(InputType.TYPE_CLASS_TEXT);
                in.setImeOptions(EditorInfo.IME_ACTION_DONE);
                in.setTextSize(26);
                dialogOpen = true;
                final AlertDialog d = new AlertDialog.Builder(MainActivity.this)
                        .setTitle(title)
                        .setView(in)
                        .setPositiveButton("تم", (x, w) -> js("window.tvText&&window.tvText(" + q(in.getText().toString()) + ")"))
                        .setNegativeButton("إلغاء", (x, w) -> js("window.tvText&&window.tvText(null)"))
                        .setOnCancelListener(x -> js("window.tvText&&window.tvText(null)"))
                        .create();
                d.setOnDismissListener(x -> { dialogOpen = false; hideSystemUi(); web.requestFocus(); });
                in.setOnEditorActionListener((v, id, ev) -> {
                    js("window.tvText&&window.tvText(" + q(in.getText().toString()) + ")");
                    d.setOnCancelListener(null);
                    d.dismiss();
                    return true;
                });
                d.show();
                in.requestFocus();
                in.postDelayed(() -> {
                    InputMethodManager im = (InputMethodManager) getSystemService(INPUT_METHOD_SERVICE);
                    if (im != null) im.showSoftInput(in, InputMethodManager.SHOW_IMPLICIT);
                }, 200);
            });
        }

        /** Downloads the APK and opens the installer. Progress goes to tvUpdate(percent | 'done' | 'error'). */
        @JavascriptInterface
        public void update(final String url) {
            new Thread(() -> {
                try {
                    File dir = new File(getCacheDir(), "upd");
                    dir.mkdirs();
                    File f = new File(dir, "SualWaJawab.apk");
                    String u = url;
                    HttpURLConnection c = null;
                    for (int i = 0; i < 6; i++) {
                        c = (HttpURLConnection) new URL(u).openConnection();
                        c.setInstanceFollowRedirects(false);
                        c.setConnectTimeout(20000);
                        c.setReadTimeout(30000);
                        int code = c.getResponseCode();
                        if (code >= 300 && code < 400) { u = c.getHeaderField("Location"); c.disconnect(); continue; }
                        break;
                    }
                    if (c == null || c.getResponseCode() != 200) throw new Exception("http");
                    long total = c.getContentLengthLong(), got = 0;
                    int last = -1;
                    try (InputStream is = c.getInputStream(); FileOutputStream os = new FileOutputStream(f)) {
                        byte[] b = new byte[16384];
                        int n;
                        while ((n = is.read(b)) > 0) {
                            os.write(b, 0, n);
                            got += n;
                            if (total > 0) {
                                int p = (int) (got * 100 / total);
                                if (p != last) { last = p; js("window.tvUpdate&&window.tvUpdate(" + p + ")"); }
                            }
                        }
                    }
                    js("window.tvUpdate&&window.tvUpdate('done')");
                    runOnUiThread(() -> install(f));
                } catch (Exception ex) {
                    js("window.tvUpdate&&window.tvUpdate('error')");
                }
            }).start();
        }
    }

    private void install(File f) {
        try {
            if (Build.VERSION.SDK_INT >= 26 && !getPackageManager().canRequestPackageInstalls()) {
                js("window.tvUpdate&&window.tvUpdate('perm')");
                startActivity(new Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES, Uri.parse("package:" + getPackageName())));
                return;
            }
            Intent i = new Intent(Intent.ACTION_VIEW);
            Uri uri;
            if (Build.VERSION.SDK_INT >= 24) {
                uri = FileProvider.getUriForFile(this, "com.sualwajawab.tv.files", f);
                i.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
            } else {
                uri = Uri.fromFile(f);
            }
            i.setDataAndType(uri, "application/vnd.android.package-archive");
            i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            startActivity(i);
        } catch (Exception ex) {
            js("window.tvUpdate&&window.tvUpdate('error')");
        }
    }
}
