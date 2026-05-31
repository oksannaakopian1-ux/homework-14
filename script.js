 function getFeedback(score, name) {
    const passingScore = 51;

    if (score < passingScore) {
      
        let missingPoints = passingScore - score;
        console.log(`სამწუხაროდ "${name}" თქვენ ვერ გადალახეთ მინიმალური ბარიერი, თქვენ დაგაკლდათ ${missingPoints} ქულა, უკეთესად მოემზადეთ`);
    } 
    else if (score >= passingScore && score <= 90) {
      
        let extraPoints = score - passingScore;
        console.log(`გილოცავთ "${name}" , თქვენ ${extraPoints} ქულით მეტი აიღეთ ბარიერზე`);
    } 
    else {
  
        console.log(`გილოცავთ "${name}", ძალიან კარგი შედეგი გაქვთ!`);
    }
}


getFeedback(30, "mindia"); 
getFeedback(70, "mindia");  
getFeedback(95, "mindia");  