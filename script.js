let ArtStudio = "Mehandi Art Studio";
console.log(ArtStudio);
let designcount=3;
console.log(designcount);
let bridaldesign = 8;
let simpledesign = 5;
let totaldesign = bridaldesign + simpledesign ;
console.log(totaldesign);
function openImage(imageSrc) {
    document.getElementById("popupImage").src=imageSrc;
    document.getElementById("imageModal").style.display="flex";
}
function closeImage()
{
    document.getElementById("imageModal").style.display="none";

}