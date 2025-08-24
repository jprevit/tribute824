let string = 'string including spaces and !'

console.log("App.js 'connected'");
console.log('App.js "connected"');
console.log(`App.js ${string}`);

function hideGallery(){
    let galleryShelfElm = document.getElementById('galleryShelf')
    // console.log(galleryShelfElm);
    galleryShelfElm.style.visibility = "hidden"
}

function unhideGallery(){
    let galleryShelfElm = document.getElementById('galleryShelf')
    // console.log(galleryShelfElm);
    galleryShelfElm.style.visibility = "visible"
}