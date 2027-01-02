/* Der Code steht nur hinter dem # und geht nie an einen Server: keine Anfragen, keine Cookies, kein Tracking.
   «App herunterladen» legt ihn in die Zwischenablage, die App trägt ihn beim ersten Start daraus ein. */
(function(){
  var de=!/^(en|fr|it|es|pt|nl|hr|sr|bs)/i.test(navigator.language||"de"),T=de?{
    h:"Machst du mit?",p:"Jemand möchte in Body Transform gemeinsam mit dir dranbleiben. Du entscheidest selbst, was die andere Person von dir sieht.",
    o:"Ich habe die App: öffnen",d:"App herunterladen",s1:"Herunterladen, Datei öffnen, installieren. Android fragt beim ersten Mal, ob der Browser Apps installieren darf.",s2:"App öffnen und einrichten.",s3:"Die Einladung erscheint danach von selbst. Falls nicht, tippe den Link in der Nachricht nochmals an.",
    c:"Klappt es nicht? Dann gib diesen Code in der App unter Community › Person hinzufügen › Code eingeben ein:",b:"Code kopieren",k:"Kopiert ✓",n:"Beim Herunterladen merkt sich dein Handy den Code in der Zwischenablage. Die App gibt es im Moment nur für Android.",ds:"Datenschutz",
    w:"Die App fehlt auf diesem Handy oder ist zu alt. Lade sie hier herunter und installiere sie, deine Daten bleiben dabei erhalten.",x:"In diesem Link fehlt der Code. Bitte die andere Person um eine neue Einladung."}:{
    h:"Are you in?",p:"Someone would like to keep at it together with you in Body Transform. You decide what the other person sees.",
    o:"I have the app: open it",d:"Download the app",s1:"Download, open the file, install. The first time, Android asks whether the browser may install apps.",s2:"Open the app and set it up.",s3:"The invitation then appears by itself. If not, tap the link in the message again.",
    c:"Not working? Enter this code in the app under Community › Add person › Enter code:",b:"Copy code",k:"Copied ✓",n:"When you download, your phone keeps the code on the clipboard. The app is currently only available for Android.",ds:"Privacy",
    w:"The app is missing on this phone or too old. Download and install it here, your data stays.",x:"This link has no code. Please ask the other person for a new invitation."};
  document.documentElement.lang=de?"de":"en";
  document.querySelectorAll("[data-t]").forEach(function(e){e.textContent=T[e.getAttribute("data-t")];});
  var $=function(i){return document.getElementById(i);},m=/^#(BT(?:-[0-9A-Z]{1,5}){6})$/.exec(location.hash.toUpperCase()),and=/android/i.test(navigator.userAgent);
  if(!m){$("w").textContent=T.x;$("w").hidden=false;return;}
  var c=m[1],copy=function(ok){if(navigator.clipboard)navigator.clipboard.writeText(c).then(ok||function(){},function(){});};
  $("k").textContent=c;$("c").hidden=false;
  if(and){$("o").href="intent://join/"+c+"#Intent;scheme=bodytransform;package=ch.loertscher.bodytransform;S.browser_fallback_url="+encodeURIComponent(location.origin+"/e?neu=1#"+c)+";end";$("o").hidden=false;}
  if(/[?&]neu=1/.test(location.search)){$("w").textContent=T.w;$("w").hidden=false;}
  $("d").addEventListener("click",function(){copy();});
  $("b").onclick=function(){copy(function(){$("b").textContent=T.k;});};
})();
