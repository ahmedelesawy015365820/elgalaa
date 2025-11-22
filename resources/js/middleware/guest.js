import Cookies from "js-cookie";

let path;
switch ( JSON.parse(localStorage.getItem('service')) || "General" ) {
    case 'Taxi':
        path= '-taxi';
        break;
    case 'Admin Restaurants':
        path= '-restaurant';
        break;
    case 'Water service':
        path= '-water';
        break;
    case 'Gas':
        path= '-gas';
        break;
    case 'Store Service':
        path= '-store';
        break;
    case 'House Cleaning':
        path= '-house-clean';
        break;
    case 'Fuel Service':
        path= '-fuel';
        break;
    case 'Printing Service':
        path= '-printing';
        break;
    case 'Design Service':
        path= '-design';
        break;
    case 'Hotel and Flight':
        path= '-hotel-flight';
        break;
    case 'Administrative Service':
        path= '-administrative';
        break;
    case 'Snapchat Lookalike':
        path= '-snapchat';
        break;
    default:
        path= '';
}

export default function guest({  next,store}){
    if (Cookies.get("token")) {

        return next({name: `dashboard${path}`});

    } else {
        return next();
    }
}

