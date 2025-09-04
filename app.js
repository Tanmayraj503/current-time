const hrs=document.querySelector('.hours');
const mins=document.querySelector('.minutes');
const secs=document.querySelector('.seconds');

setInterval(() => {
    let now = new Date();
    hrs.innerHTML = now.getHours()<10?'0'+now.getHours():now.getHours();
    mins.innerHTML = now.getMinutes()<10?'0'+now.getMinutes():now.getMinutes();
    secs.innerHTML = now.getSeconds()<10?'0'+now.getSeconds():now.getSeconds();

}, 1000);