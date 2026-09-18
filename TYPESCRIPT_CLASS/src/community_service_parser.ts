const greeting = "Greeting!"
console.log(greeting);;

// Community Service request
type CommunityRequest = {
    class: string,
    place: string,
    building: string,
    complainer: string | string[],
}

const request: CommunityRequest = {
    class: "Insufficient Water Supply",
    place: "Nyanya",
    building: "EFKO MALL",
    complainer: "Early Code Institute",
}

// Reqest Parsed
// -------------
// class: "Insufficient Water Supply",
//     place: "Nyanya",
//  building: "EFKO MALL",
//     complainer: "Early Code Institute",

function requestParser(request: CommunityRequest){
    console.log("request.class: ", request.class);
    console.log("request.place: ", request.place);
    console.log("request.building: ", request.building);
    console.log("request.complainer: ", request.complainer);
}
requestParser(request);