var dt1 = new Date();
setInterval(() => {
    var str = dt1.getHours() % 12 + ":" + dt1.getMinutes() +" ";
dt1.getHours() > 0 ? str += "PM" : str += "AM";
document.querySelector(".timing").textContent = str;

},1000);

var dt2 = new Date();
setInterval(() => {
    var timing = dt2.getDate() + (dt2.getMonth() + 1) + "." + dt2.getHours() % 12 + ":" + dt2.getMinutes() + " ";
dt2.getHours() > 0 ? timing += "PM" : timing += "AM";  
document.querySelector(".lowertime").textContent = timing;
},1000);
