package br.com.adonias.celineworld;
import android.app.*;
import android.content.*;
import android.content.pm.*;
import android.graphics.Color;
import android.net.Uri;
import android.os.*;
import android.provider.Settings;
import android.view.*;
import android.webkit.*;
import android.widget.*;
import org.json.JSONObject;
import android.os.CancellationSignal;
import androidx.credentials.CredentialManager;
import androidx.credentials.CredentialManagerCallback;
import androidx.credentials.GetCredentialRequest;
import androidx.credentials.GetCredentialResponse;
import androidx.credentials.CustomCredential;
import androidx.credentials.exceptions.GetCredentialException;
import com.google.android.libraries.identity.googleid.GetSignInWithGoogleOption;
import com.google.android.libraries.identity.googleid.GoogleIdTokenCredential;
import java.io.*;
import java.net.URL;
import java.net.HttpURLConnection;
import java.security.MessageDigest;
import java.util.Arrays;
import java.util.concurrent.Executors;
import java.util.concurrent.ExecutorService;

public final class MainActivity extends Activity {
 static final String BASE="https://adonias864.github.io/celine-world/";
 static final String MANIFEST=BASE+"android/update.json";
 static final String APK=BASE+"android/CelineWorld.apk";
 static final String SHARE_LINK="https://is.gd/celineworld";
 static final int VERSION=4, MAX_APK=100*1024*1024;
 final ExecutorService worker=Executors.newSingleThreadExecutor();
 WebView web; FrameLayout root; LinearLayout errorPanel; ProgressBar progress;
 boolean checking=false, downloading=false, pendingInstall=false, dead=false, googleBusy=false;
 static final String WEB_CLIENT_ID="720753093799-fpj3cu2ben5q7qjunlcqjghhn7i015e8.apps.googleusercontent.com";
 CancellationSignal googleCancel;
 @Override public void onCreate(Bundle state){super.onCreate(state); immersive();
  root=new FrameLayout(this);root.setBackgroundColor(Color.parseColor("#FFF2F9"));
  web=new WebView(this);root.addView(web,new FrameLayout.LayoutParams(-1,-1));
  progress=new ProgressBar(this,null,android.R.attr.progressBarStyleHorizontal);
  FrameLayout.LayoutParams bar=new FrameLayout.LayoutParams(-1,6,Gravity.TOP); root.addView(progress,bar);
  errorPanel=new LinearLayout(this);errorPanel.setOrientation(1);errorPanel.setGravity(Gravity.CENTER);errorPanel.setPadding(24,24,24,24);errorPanel.setBackgroundColor(Color.parseColor("#FFF2F9"));
  TextView msg=new TextView(this);msg.setText("Celine World precisa de conexão para entrar.\nConfira sua internet e tente novamente.");msg.setGravity(Gravity.CENTER);msg.setTextColor(Color.parseColor("#563E68"));msg.setTextSize(18);errorPanel.addView(msg);
  Button retry=new Button(this);retry.setText("Tentar novamente");retry.setOnClickListener(v->loadGame());errorPanel.addView(retry);
  errorPanel.setVisibility(View.GONE);root.addView(errorPanel,new FrameLayout.LayoutParams(-1,-1));
  setContentView(root);
  WebSettings s=web.getSettings();s.setJavaScriptEnabled(true);s.setDomStorageEnabled(true);s.setDatabaseEnabled(true);s.setAllowFileAccess(false);s.setAllowContentAccess(false);s.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);s.setMediaPlaybackRequiresUserGesture(false);s.setCacheMode(WebSettings.LOAD_DEFAULT);s.setSupportMultipleWindows(false);s.setJavaScriptCanOpenWindowsAutomatically(false);s.setUserAgentString(s.getUserAgentString()+" CelineWorldAndroid/1.0.3");
  CookieManager.getInstance().setAcceptCookie(true);CookieManager.getInstance().setAcceptThirdPartyCookies(web,false);
  web.setWebChromeClient(new WebChromeClient(){public void onProgressChanged(WebView w,int p){progress.setProgress(p);progress.setVisibility(p==100?View.GONE:View.VISIBLE);}});
  web.setWebViewClient(new WebViewClient(){
   @Override public boolean shouldOverrideUrlLoading(WebView w,WebResourceRequest request){if(!request.isForMainFrame())return false;Uri u=request.getUrl();if(isGame(u)){if("1".equals(u.getQueryParameter("native-google"))){nativeGoogleLogin();return true;}return false;}if("https".equals(u.getScheme()))openBrowser(u);return true;}
   @Override public void onReceivedError(WebView w,WebResourceRequest req,WebResourceError e){if(req.isForMainFrame())showError();}
   @Override public void onReceivedHttpError(WebView w,WebResourceRequest req,WebResourceResponse res){if(req.isForMainFrame()&&res.getStatusCode()>=400)showError();}
   @Override public void onPageFinished(WebView w,String url){if(!isGame(Uri.parse(url)))return;CookieManager.getInstance().flush();w.evaluateJavascript("(function(){var b=document.getElementById('google-login');if(b&&!b.dataset.cwApkBound){b.dataset.cwApkBound='1';b.textContent='Continuar com Google';b.addEventListener('click',function(e){e.preventDefault();e.stopImmediatePropagation();location.href='?native-google=1';},true);}})()",null);}
  });
  if(state==null||web.restoreState(state)==null)loadGame();checkUpdates(false);
 }
 boolean isGame(Uri u){return "https".equals(u.getScheme())&&"adonias864.github.io".equalsIgnoreCase(u.getHost())&&(u.getPath().equals("/celine-world")||u.getPath().startsWith("/celine-world/"));}
 void loadGame(){errorPanel.setVisibility(View.GONE);progress.setVisibility(View.VISIBLE);web.loadUrl(BASE+"?app=android&fresh="+System.currentTimeMillis());}
 void showError(){errorPanel.setVisibility(View.VISIBLE);progress.setVisibility(View.GONE);}
 void openBrowser(Uri u){try{startActivity(new Intent(Intent.ACTION_VIEW,u));}catch(Exception ex){toast("Nenhum navegador disponível.");}}
 boolean isLoginPage(String address){if(address==null)return false;Uri u=Uri.parse(address);return isGame(u)&&("/celine-world/".equals(u.getPath())||"/celine-world/index.html".equals(u.getPath()));}
 void loginMessage(String message){if(!dead&&isLoginPage(web.getUrl()))web.evaluateJavascript("(function(){const x=document.getElementById('auth-message');if(x)x.textContent="+JSONObject.quote(message)+";})()",null);}
 void nativeGoogleLogin(){
  if(dead||googleBusy||!isLoginPage(web.getUrl()))return;
  googleBusy=true; loginMessage("Selecione sua conta Google…");
  byte[] random=new byte[24];new java.security.SecureRandom().nextBytes(random);
  String nonce=android.util.Base64.encodeToString(random,android.util.Base64.URL_SAFE|android.util.Base64.NO_WRAP|android.util.Base64.NO_PADDING);
  try {
   CredentialManager manager=CredentialManager.create(this);
   GetSignInWithGoogleOption option=new GetSignInWithGoogleOption.Builder(WEB_CLIENT_ID).setNonce(nonce).build();
   GetCredentialRequest request=new GetCredentialRequest.Builder().addCredentialOption(option).build();
   googleCancel=new CancellationSignal();
   manager.getCredentialAsync(this,request,googleCancel,getMainExecutorCompat(),new CredentialManagerCallback<GetCredentialResponse,GetCredentialException>(){
    @Override public void onResult(GetCredentialResponse result){
     googleBusy=false; if(dead||!isLoginPage(web.getUrl()))return;
     try{
      if(!(result.getCredential() instanceof CustomCredential))throw new SecurityException("Resposta inesperada");
      CustomCredential credential=(CustomCredential)result.getCredential();
      if(!GoogleIdTokenCredential.TYPE_GOOGLE_ID_TOKEN_CREDENTIAL.equals(credential.getType()))throw new SecurityException("Credencial inesperada");
      String token=GoogleIdTokenCredential.createFrom(credential.getData()).getIdToken();
      String[] parts=token.split("\\.");
      if(parts.length!=3||token.length()>16000)throw new SecurityException("Credencial inválida");
      JSONObject claims=new JSONObject(new String(android.util.Base64.decode(parts[1],android.util.Base64.URL_SAFE|android.util.Base64.NO_WRAP),java.nio.charset.StandardCharsets.UTF_8));
      if(!nonce.equals(claims.optString("nonce"))||!WEB_CLIENT_ID.equals(claims.optString("aud")))throw new SecurityException("Sessão inválida");
      // Token is delivered in memory to the same trusted web origin, not in a URL,
      // log, persistent storage or cross-app intent. Firebase validates it and restores
      // the original account UID. The existing game's onAuthStateChanged loads progress.
      final String script="(async function(t){try{if(location.origin!=='https://adonias864.github.io'||!['/celine-world/','/celine-world/index.html'].includes(location.pathname))return;const f=await import('https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js');const auth=f.getAuth();await f.signInWithCredential(auth,f.GoogleAuthProvider.credential(t));}catch(e){const x=document.getElementById('auth-message');if(x)x.textContent='Não foi possível entrar com Google. Tente novamente.';}})("+JSONObject.quote(token)+")";
      loginMessage("Conectando sua conta…");
      if(isLoginPage(web.getUrl()))web.evaluateJavascript(script,null);
     }catch(Exception e){loginMessage("Não foi possível validar o login. Tente novamente.");}
    }
    @Override public void onError(GetCredentialException error){googleBusy=false;loginMessage("Login não concluído. Tente novamente ou entre com e-mail e senha.");}
   });
  }catch(Exception e){googleBusy=false;loginMessage("Login Google indisponível neste dispositivo.");}
 }
 java.util.concurrent.Executor getMainExecutorCompat(){return action->runOnUiThread(action);}
 void immersive(){getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_FULLSCREEN|View.SYSTEM_UI_FLAG_HIDE_NAVIGATION|View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY|View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN|View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION|View.SYSTEM_UI_FLAG_LAYOUT_STABLE);getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);}
 @Override public void onWindowFocusChanged(boolean f){super.onWindowFocusChanged(f);if(f)immersive();}
 @Override public void onSaveInstanceState(Bundle b){super.onSaveInstanceState(b);web.saveState(b);}
 @Override public void onBackPressed(){
  new AlertDialog.Builder(this).setTitle("Celine World • 1.0.3").setItems(new String[]{"Continuar jogando","Compartilhar app","Verificar atualização do APK","Abrir no navegador","Sair"},(d,i)->{if(i==1)showShare();else if(i==2)checkUpdates(true);else if(i==3)openBrowser(Uri.parse(BASE));else if(i==4)finish();}).show();
 }
 int dp(float value){return Math.round(value*getResources().getDisplayMetrics().density);}
 void showShare(){
  ScrollView scroll=new ScrollView(this);scroll.setFillViewport(false);
  LinearLayout panel=new LinearLayout(this);panel.setOrientation(LinearLayout.VERTICAL);panel.setGravity(Gravity.CENTER_HORIZONTAL);panel.setPadding(dp(22),dp(8),dp(22),dp(8));scroll.addView(panel,new ScrollView.LayoutParams(-1,-2));
  TextView hint=new TextView(this);hint.setGravity(Gravity.CENTER);hint.setText("Escaneie o QR Code para baixar o Celine World.");hint.setTextColor(Color.parseColor("#63496D"));hint.setTextSize(14);panel.addView(hint,new LinearLayout.LayoutParams(-1,-2));
  ImageView qr=new ImageView(this);qr.setImageResource(R.drawable.share_qr);qr.setScaleType(ImageView.ScaleType.FIT_CENTER);qr.setContentDescription("QR Code para a página de download do Celine World");
  int screenDp=(int)(getResources().getDisplayMetrics().heightPixels/getResources().getDisplayMetrics().density);
  int size=dp(Math.max(148,Math.min(192,screenDp-184)));LinearLayout.LayoutParams qrParams=new LinearLayout.LayoutParams(size,size);qrParams.setMargins(0,dp(8),0,dp(4));panel.addView(qr,qrParams);
  TextView link=new TextView(this);link.setText(SHARE_LINK);link.setTextColor(Color.parseColor("#993989"));link.setTextSize(17);link.setGravity(Gravity.CENTER);link.setTypeface(null,android.graphics.Typeface.BOLD);link.setTextIsSelectable(true);panel.addView(link,new LinearLayout.LayoutParams(-1,-2));
  new AlertDialog.Builder(this).setTitle("Compartilhar app").setView(scroll)
   .setNeutralButton("Fechar",null)
   .setNegativeButton("Copiar link",(d,w)->{android.content.ClipboardManager clip=(android.content.ClipboardManager)getSystemService(CLIPBOARD_SERVICE);clip.setPrimaryClip(ClipData.newPlainText("Celine World",SHARE_LINK));toast("Link copiado!");})
   .setPositiveButton("Compartilhar",(d,w)->{Intent send=new Intent(Intent.ACTION_SEND).setType("text/plain").putExtra(Intent.EXTRA_SUBJECT,"Celine World").putExtra(Intent.EXTRA_TEXT,"Jogue Celine World! Baixe o app: "+SHARE_LINK);startActivity(Intent.createChooser(send,"Compartilhar Celine World"));}).show();
 }

 @Override public void onPause(){super.onPause();if(web!=null)web.onPause();CookieManager.getInstance().flush();}
 @Override public void onResume(){super.onResume();if(web!=null)web.onResume();if(pendingInstall&&Build.VERSION.SDK_INT>=26&&getPackageManager().canRequestPackageInstalls()){pendingInstall=false;installVerified();}}
 @Override protected void onDestroy(){dead=true;if(googleCancel!=null)googleCancel.cancel();worker.shutdownNow();if(web!=null){web.stopLoading();web.destroy();}super.onDestroy();}
 void toast(String msg){if(!dead)Toast.makeText(this,msg,Toast.LENGTH_LONG).show();}
 static HttpURLConnection connect(String url)throws Exception{HttpURLConnection c=(HttpURLConnection)new URL(url).openConnection();c.setConnectTimeout(15000);c.setReadTimeout(25000);c.setUseCaches(false);c.setInstanceFollowRedirects(false);c.setRequestProperty("Cache-Control","no-cache");if(c.getResponseCode()!=200){c.disconnect();throw new IOException("HTTP "+c.getResponseCode());}return c;}
 static byte[] readLimited(InputStream in,int max)throws Exception{ByteArrayOutputStream out=new ByteArrayOutputStream();byte[] b=new byte[8192];int n;while((n=in.read(b))!=-1){if(out.size()+n>max)throw new IOException("Arquivo grande");out.write(b,0,n);}return out.toByteArray();}
 void checkUpdates(boolean manual){if(checking||downloading)return;checking=true;worker.execute(()->{try{HttpURLConnection c=connect(MANIFEST+"?t="+System.currentTimeMillis());JSONObject m;try(InputStream in=c.getInputStream()){m=new JSONObject(new String(readLimited(in,32768),java.nio.charset.StandardCharsets.UTF_8));}finally{c.disconnect();}
 int code=m.getInt("versionCode");String name=m.getString("versionName"),hash=m.getString("sha256");long bytes=m.getLong("size");if(!APK.equals(m.getString("apk"))||!getPackageName().equals(m.getString("package"))||!hash.matches("[0-9a-f]{64}")||bytes<=0||bytes>MAX_APK)throw new IOException("Manifesto inválido");
 runOnUiThread(()->{checking=false;if(dead)return;if(code>VERSION)new AlertDialog.Builder(this).setTitle("Nova atualização disponível").setMessage("Celine World "+name+" já está disponível. Atualize sem sair para o repositório.").setPositiveButton("Atualizar agora",(d,w)->download(code,hash,bytes)).setNegativeButton("Mais tarde",null).show();else if(manual)toast("O aplicativo já está atualizado.");});
 }catch(Exception e){runOnUiThread(()->{checking=false;if(manual)toast("Não foi possível verificar a atualização. Tente novamente.");});}});}
 File updateFile(){return new File(getFilesDir(),"updates/CelineWorld.apk");}
 void download(int code,String expected,long bytes){if(downloading)return;downloading=true;ProgressDialog pd=new ProgressDialog(this);pd.setMessage("Baixando atualização…");pd.setProgressStyle(ProgressDialog.STYLE_HORIZONTAL);pd.setMax(100);pd.setCancelable(false);pd.show();
 worker.execute(()->{File dest=updateFile(),tmp=new File(dest.getParentFile(),"download.tmp.apk");try{dest.getParentFile().mkdirs();MessageDigest digest=MessageDigest.getInstance("SHA-256");HttpURLConnection c=connect(APK+"?v="+code);long total=0;try(InputStream in=c.getInputStream();FileOutputStream out=new FileOutputStream(tmp)){byte[] buffer=new byte[32768];int n;while((n=in.read(buffer))!=-1){total+=n;if(total>bytes||total>MAX_APK)throw new IOException("Tamanho incorreto");digest.update(buffer,0,n);out.write(buffer,0,n);final int pct=(int)(100*total/bytes);runOnUiThread(()->{if(!dead)pd.setProgress(pct);});}}finally{c.disconnect();}
 if(total!=bytes||!hex(digest.digest()).equals(expected)||!validPackage(tmp,code))throw new SecurityException("APK não verificado");if(dest.exists()&&!dest.delete())throw new IOException("Arquivo anterior");if(!tmp.renameTo(dest))throw new IOException("Falha ao salvar");
 runOnUiThread(()->{downloading=false;if(dead)return;pd.dismiss();installVerified();});
 }catch(Exception e){tmp.delete();runOnUiThread(()->{downloading=false;if(dead)return;pd.dismiss();toast("Atualização não concluída. Tente novamente.");});}});}
 boolean validPackage(File file,int code){try{int flags=Build.VERSION.SDK_INT>=28?PackageManager.GET_SIGNING_CERTIFICATES:PackageManager.GET_SIGNATURES;PackageManager pm=getPackageManager();PackageInfo local=pm.getPackageInfo(getPackageName(),flags), next=pm.getPackageArchiveInfo(file.getAbsolutePath(),flags);if(next==null||!getPackageName().equals(next.packageName)||next.versionCode!=code||code<=VERSION)return false;Signature[] a=Build.VERSION.SDK_INT>=28?local.signingInfo.getApkContentsSigners():local.signatures;Signature[] b=Build.VERSION.SDK_INT>=28?next.signingInfo.getApkContentsSigners():next.signatures;return a!=null&&b!=null&&a.length==1&&b.length==1&&Arrays.equals(a[0].toByteArray(),b[0].toByteArray());}catch(Exception e){return false;}}
 static String hex(byte[] bytes){StringBuilder b=new StringBuilder();for(byte v:bytes)b.append(String.format(java.util.Locale.ROOT,"%02x",v&255));return b.toString();}
 void installVerified(){try{if(!updateFile().isFile()){toast("Baixe a atualização novamente.");return;}if(Build.VERSION.SDK_INT>=26&&!getPackageManager().canRequestPackageInstalls()){new AlertDialog.Builder(this).setTitle("Permitir instalação").setMessage("O Android precisa autorizar a instalação de atualizações pelo Celine World.").setPositiveButton("Permitir",(d,w)->{pendingInstall=true;startActivity(new Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES,Uri.parse("package:"+getPackageName())));}).setNegativeButton("Mais tarde",null).show();return;}
 Uri uri=Uri.parse("content://"+getPackageName()+".updates/CelineWorld.apk");Intent i=new Intent(Intent.ACTION_VIEW);i.setDataAndType(uri,"application/vnd.android.package-archive");i.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);startActivity(i);
 }catch(Exception e){toast("Não foi possível abrir o instalador do Android.");}}
}
