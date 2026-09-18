"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const greeting = "Greeting!";
console.log(greeting);
;
const request = {
    class: "Insufficient Water Supply",
    place: "Nyanya",
    building: "EFKO MALL",
    complainer: "Early Code Institute",
};
// Reqest Parsed
// -------------
// class: "Insufficient Water Supply",
//     place: "Nyanya",
//  building: "EFKO MALL",
//     complainer: "Early Code Institute",
function requestParser(request) {
    console.log("request.class: ", request.class);
    console.log("request.place: ", request.place);
    console.log("request.building: ", request.building);
    console.log("request.complainer: ", request.complainer);
}
requestParser(request);
//# sourceMappingURL=community_service_parser.js.map