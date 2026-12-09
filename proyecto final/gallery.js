function upDate(previewPic){
      document.getElementById("image").innerHTML = "It is " + previewPic.alt;
      document.getElementById("image").style.backgroundImage =  "url('" + previewPic.src + "')";
      console.log("evento update")
 
	}

function unDo(){
        document.getElementById("image").innerHTML = "Who is that Pokemon?";
        document.getElementById("image").style.backgroundImage = "none";
        console.log("evento undo")

	}
    
var images = document.querySelectorAll("img");

for (let i = 0; i < images.length; i++) {
    images[i].setAttribute("tabindex", "0");
    images[i].setAttribute("onblur","unDo()");
    images[i].setAttribute("onfocus","upDate(this)");
}

console.log("images", images.length);

function Welcome(){
    document.getElementById("mensaje").innerHTML = "Welcome, thanks for visiting us";
}
      
     
    

    