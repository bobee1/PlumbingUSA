window.dataLayer=window.dataLayer||[];
function gtag(){dataLayer.push(arguments);}
gtag('js',new Date());
gtag('config','G-2QYK3W0TW4');
// Count phone taps and contact-form sends as key events.
document.addEventListener('click',function(e){
  var a=e.target.closest&&e.target.closest('a[href^="tel:"]');
  if(a){gtag('event','click_to_call',{link_url:a.getAttribute('href'),page_path:location.pathname});}
});
document.addEventListener('submit',function(e){
  if(e.target&&e.target.matches('form')){gtag('event','generate_lead',{form_location:location.pathname});}
});
