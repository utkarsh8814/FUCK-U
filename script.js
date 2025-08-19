function myFunc(){
    const x = document.querySelector('.name');
    const name = x.value.trim().toLowerCase();


    if (name == 'jasveer') {
        document.querySelector('.second').innerHTML = "FUCK YOU LASSIII......TING DING DING DING!";
    } else if (name == 'shreyan' || name == 'shreyaan') {
        document.querySelector('.second').innerHTML = "GAAND MARA NA LAWDE!!!!";
    } else if (name == 'utkarsh') {
        document.querySelector('.second').innerHTML = "HE IS THE REAL GOAT 😎";
    } else if (name == 'ansh') {
        document.querySelector('.second').innerHTML = "DU KA CHODAAA";
    } else if (name == 'kartik') {
        document.querySelector('.second').innerHTML = "DU KA CHODAAAAAAAA";
    } else if (name == 'shaurya' || name == 'shourya') {
        document.querySelector('.second').innerHTML = "FUCK U BITCH";
    } else if (name == 'rhythm') {
        document.querySelector('.second').innerHTML = "LUND AADMI EK DUM";
    } else if (name == '') {
        document.querySelector('.second').innerHTML = "NAAM DAAL NA KUCH LAWDE";
    } else {
        document.querySelector('.second').innerHTML = "ABE JO HAMARE GRP MEIN LOG HAIN UNHI KA DAAL";
    }
}