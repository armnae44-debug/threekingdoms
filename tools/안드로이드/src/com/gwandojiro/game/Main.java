package com.gwandojiro.game;

import android.app.Activity;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.view.View;
import android.view.WindowManager;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.util.HashMap;

/** 앱 안에 든 게임 파일(assets/www)을 화면 가득 띄운다. 인터넷은 쓰지 않는다. */
public class Main extends Activity {
  static final String HOST = "gwandojiro.localhost";
  WebView web;

  @Override protected void onCreate(Bundle b) {
    super.onCreate(b);
    getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
    web = new WebView(this);
    web.setBackgroundColor(0xff000000);
    web.setOverScrollMode(View.OVER_SCROLL_NEVER);
    WebSettings s = web.getSettings();
    s.setJavaScriptEnabled(true);
    s.setDomStorageEnabled(true);                    // 저장 칸
    s.setMediaPlaybackRequiresUserGesture(false);
    s.setUseWideViewPort(true);
    s.setTextZoom(100);                              // 휴대폰 글자 크기 설정에 화면이 깨지지 않게
    s.setAllowFileAccess(false);
    s.setAllowContentAccess(false);
    web.setWebChromeClient(new WebChromeClient());   // 덮어쓰기·지우기 확인 창
    web.setWebViewClient(new Files());
    setContentView(web);
    web.loadUrl("https://" + HOST + "/index.html");
  }

  class Files extends WebViewClient {
    @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
      Uri u = r.getUrl();
      if (!HOST.equals(u.getHost())) return null;
      String p = u.getPath();
      try {
        String m = mime(p);
        return new WebResourceResponse(m, m.startsWith("text/") ? "utf-8" : null, getAssets().open("www" + p));
      } catch (IOException e) {
        return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found",
            new HashMap<String, String>(), new ByteArrayInputStream(new byte[0]));
      }
    }

    @SuppressWarnings("deprecation")
    @Override public boolean shouldOverrideUrlLoading(WebView v, String url) {
      if (HOST.equals(Uri.parse(url).getHost())) return false;
      if (url.startsWith("https://")) try { startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(url))); } catch (Exception e) { }
      return !url.startsWith("about:");
    }
  }

  static String mime(String p) {
    if (p.endsWith(".html")) return "text/html";
    if (p.endsWith(".css")) return "text/css";
    if (p.endsWith(".webp")) return "image/webp";
    if (p.endsWith(".mp3")) return "audio/mpeg";
    if (p.endsWith(".m4a")) return "audio/mp4";
    if (p.endsWith(".woff2")) return "font/woff2";
    return "application/octet-stream";
  }

  @Override public void onWindowFocusChanged(boolean f) {
    super.onWindowFocusChanged(f);
    if (f) getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
        | View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_STABLE
        | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
  }

  @Override protected void onPause() { web.evaluateJavascript("window.hush141&&hush141(true)", null); web.onPause(); super.onPause(); }     // 다른 앱으로 가면 음악도 멈춘다
  @Override protected void onResume() { super.onResume(); web.onResume(); web.evaluateJavascript("window.hush141&&hush141(document.hidden)", null); }
  @Override public void onBackPressed() { moveTaskToBack(true); }            // 뒤로 가기에 읽던 자리가 날아가지 않게
  @Override protected void onDestroy() { web.destroy(); super.onDestroy(); }
}
