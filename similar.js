//----------------------------------------------------------------------------------
//Similar cases functionality
//Normally data is stored in DB, when app sends a request to DB, it return an array of data as below:
//Link: https://www.imdb.com/chart/top/
let items =[{id: 1, name: "Bung Siriboon", year: 2011, age: 13, image_url: "Images/index images/bung-siriboon-1.png", description: "Bung Siriboon has been covered in this website."}, 
    {id: 2, name: "Cherie Westell", year: 2000, age: 15, image_url: "Images/similar images/1 Cherie Westell.jpg", description: "Cherie Westell vanished on December 12th 2000 in Wantirna South (Melbourne) after attending a dental appointment. Investigators consider her disappearance suspicious and believe she was met with foul play."}, 
    {id: 3, name: "Madeleine McCann", year: 2007, age: 3, image_url: "Images/similar images/2 Madeleine McCann.png", description: "Madeleine McCann disappeared on May 3rd 2007 from a holiday apartment in Portular while her parents dined nearby. The case became one of the most globally publicised missing-person cases of modern times. Despite extensive investigation, her case remains a mystery."}, 
    {id: 4, name: "Tej Chitnis", year: 2016, age: 21, image_url: "Images/similar images/3 Tej Chitnis.png", description: "Tej Chitnis was last seen on April 27th 2016 leaving his home in Melbourne in his silver VW Golf. His vehicle was spotted on CCTV travelling east at around 11:34am. Neither he nor his car have been located."}, 
    {id: 5, name: "Samantha Murphy", year: 2024, age: 51, image_url: "Images/similar images/4 Samantha Murphy.png", description: "Samantha Murphy vanished after leaving for a Sunday morning run on February 4th 2024. A 22 year old man was later charged with her murder; though her body has never been found."}, 
    {id: 6, name: "Sharron Phillips", year: 1986, age: 20, image_url: "Images/similar images/5 Sharron Phillips.png", description: "Sharron Phillips disappeared on May 8th from Wacol (Brisbane) after running out of petrol on the side of the road. Her car, shoes, and purse were left behind. Her death has been declared suspicious, though no one has been held accountable."}, 
    {id: 7, name: "Isla Bell", year: 2024, age: 19, image_url: "Images/similar images/6 Isla Bell.png", description: "Isla Bell was murdered during October 2024 in Melbourne. Her remains were found hidden inside a refrigerator of a waste management site. Two men have been charged in relation to her death."}, 
    {id: 8, name: "Linden Malayta", year: 2019, age: 14, image_url: "Images/similar images/7 Linden Malayta.png", description: "Linden Malayta disappeared in 2019 under unexplained circumstances. As of 2023 his case was dropped as a missing person after it was revealed that he was shot. Case details remain scarce and investigation continues."}
];

//JS function to display a list of items
function displayItems(itemList) {
    let allItems = "";
    // Loop through all items in the itemList and extract the data, add it to this string above
    for(let i = 0; i < itemList.length ; i++) {
        let itemData = `
            <div class = "item-card">
                <h2> ${itemList[i].name} </h2>
                <p>Year: ${itemList[i].year} </p>
                <p>Age: ${itemList[i].age} </p>
                <img src = "${itemList[i].image_url}" alt = "${itemList[i].name}" style = "height: 150px" >
                <p>${itemList[i].description}</p>
            </div>
        `;

        //Add this itemData to the "allItems" variable
        allItems += itemData;
    }
    //Return value
    return allItems;
}
//Call and execute this displayItems and display them all on html
document.getElementById("itemList").innerHTML = displayItems(items);

//Search function
function searchItems() {
    //Get entered keywords
    let keywords = document.getElementById("searchInput").value.toLowerCase();
    //Filter the array of items and keep only items containing keywords
    let filteredItem = items.filter(
        item => {return item.name.toLocaleLowerCase().includes(keywords); }
    );
    //Display this filtered array
    document.getElementById("itemList").innerHTML = displayItems(filteredItem);
}

//Sort by age
function sortByAge() {
    //Sort the array of items by price
    let sortedItem = items.sort(
        (item1, item2) => (item1.age < item2.age) ? 1: -1
    );
    //Display this sorted array on HTML
    document.getElementById("itemList").innerHTML = displayItems(sortedItem);
}

//Sort by year
function sortByYear() {
    //Sort the array of items by year
    let sortedItem = items.sort(
        (item1, item2) => (item1.year < item2.year) ? 1: -1
    );
    //Display this sorted array on HTML
    document.getElementById("itemList").innerHTML = displayItems(sortedItem);
}

//Sort by name
function sortByName() {
    //Sort the array of items by name
    let sortedItem = items.sort(
        (item1, item2) => (item1.name > item2.name) ? 1: -1
    );
    //Display this sorted array on HTML
    document.getElementById("itemList").innerHTML = displayItems(sortedItem);
}