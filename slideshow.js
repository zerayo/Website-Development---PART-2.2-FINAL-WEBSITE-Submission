//----------------------------------------------------------------------------------
//Slideshow functionality
//Have all names and images
let slideshowItems = [{title: "Bung's parents", image_url: "Images/index images/slideshow images/bung siriboon parents missing poster.png"},
    {title: "Bung Siriboon", image_url: "Images/index images/slideshow images/Bung_school_uniform_with_backpack.jpg"},
    {title: "Bung Siriboon", image_url: "Images/index images/slideshow images/bung siriboon in room.jpg"},
    {title: "Bung Siriboon", image_url: "Images/index images/slideshow images/bung1.jpg"},
    {title: "Bung Siriboon", image_url: "Images/index images/slideshow images/bung2.jpg"},
    {title: "Bung Siriboon", image_url: "Images/index images/slideshow images/bung3.jpg"},
    {title: "Bung Siriboon", image_url: "Images/index images/slideshow images/bung4.jpg"},
    {title: "Bung's parents", image_url: "Images/index images/slideshow images/bungparents1.jpg"},
    {title: "Bung's parents", image_url: "Images/index images/slideshow images/bungparents2.jpg"},
    {title: "Bung's parents", image_url: "Images/index images/slideshow images/bungparents3.jpg"},
]


//Create an index
let index = 0;
function playSlideShow() {
    const scrollY = window.scrollY;

    //Increase the index -> loop through all items
    //Increase the index by 1 and check if the index reaches the last slide or not
    if(index < slideshowItems.length - 1){
        index++; //Increment the index
    }   else {
        index = 0;
    }

    //Update the image url and title
    document.getElementById('slide-image').src = slideshowItems[index].image_url;

    window.scrollTo(0, scrollY);

    //Wait 2 seconds and move on to the next index
    setTimeout(playSlideShow, 2000); //2000ms
}


//Call and execute this function
playSlideShow();