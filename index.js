function getAge(){
    const dayInput = document.getElementById('day');
    const monthInput = document.getElementById('month');
    const yearInput = document.getElementById('year');
    const dayValue = dayInput.value.trim();
    const monthValue = monthInput.value.trim();
    const yearValue = yearInput.value.trim();
    const daysResult = document.getElementById('daysResult');
    const monthsResult = document.getElementById('monthsResult');
    const yearsResult = document.getElementById('yearsResult');

    clearErrors();
    let hasError = false;

    if(!dayValue){
        showError(dayInput,'day',"This field is required");
        hasError = true;
    }
    if(!monthValue){
        showError(monthInput,'month',"This field is required");
        hasError = true;
    }
    if(!yearValue){
        showError(yearInput,'year',"This field is required");
        hasError = true;
    }
    if(hasError) return;

    const day = parseInt(dayValue,10);
    const month = parseInt(monthValue,10);
    const year = parseInt(yearValue,10);

    if(isNaN(day)){
        showError(dayInput,'day',"Must be a number");
        hasError = true;
    }
     if(isNaN(month)){
        showError(monthInput,'month',"Must be a number");
        hasError = true;
    }
     if(isNaN(year)){
        showError(yearInput,'year',"Must be a number");
        hasError = true;
    }
    if (hasError) return;

    const currentDate = new Date();
    const currentYear = currentDate.getFullYear();
    
    if (year > currentYear){
        showError(yearInput,'year',"Must be in the past");
        hasError = true;
    }
    if(month < 1 || month > 12){
        showError(monthInput,'month',"Must be a valid month");
        hasError = true;
    }
    const inputDate = new Date(year,month - 1,day);
    if(inputDate.getFullYear() !== year || inputDate.getMonth() !== month - 1 || inputDate.getDate() !== day ){
        showError(dayInput,'day',"Must be a valid date");
        hasError = true;
    }

    if(inputDate > currentDate){
        showError(yearInput,'year',"Must be in the past");
        hasError=true;
    }
    if(hasError) return;

    let ageYears = currentDate.getFullYear() - inputDate.getFullYear();
    let ageMonths = currentDate.getMonth() - inputDate.getMonth();
    let ageDays = currentDate.getDate() - inputDate.getDate();

    if (ageDays < 0){
        ageMonths--;
        const prevMonths = new Date(currentDate.getFullYear(),currentDate.getMonth(),0);
        ageDays += prevMonths.getDate();
    }
    if(ageMonths < 0){
        ageYears--;
        ageMonths += 12;
    }

    yearsResult.textContent = ageYears;
    monthsResult.textContent = ageMonths;
    daysResult.textContent = ageDays;
}

function showError(inputElement,className,message){
    document.querySelector('.age-calculator__display').style.color = "var(--alert-color)";
    inputElement.style.borderColor = "var(--alert-color)";
    document.querySelector(`.age-calculator__p--red.${className}`).textContent = message;
}

function clearErrors(){
    document.querySelector('.age-calculator__display').style.color ="";
    const inputs = document.querySelectorAll('.age-calculator__input');
    inputs.forEach(input =>{
        input.style.borderColor = "grey";
    })

    const errorMessages = document.querySelectorAll('.age-calculator__p--red');
    errorMessages.forEach(errorMessage =>{
        errorMessage.textContent = "";
    })

    document.getElementById('yearsResult').textContent = "--";
    document.getElementById('monthsResult').textContent = "--";
    document.getElementById('daysResult').textContent = "--";
}