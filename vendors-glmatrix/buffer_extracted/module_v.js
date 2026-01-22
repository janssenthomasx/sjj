/**
 * Module: module__V
 * Original ID: %V
 */

A => {

    var t = Math.floor((A.tm_yday + 7 - (A.tm_wday + 6) % 7) / 7);
    if ((A.tm_wday + 371 - A.tm_yday - 2) % 7  <=  2  &&  t++, t) {

        if (53  ==  t) {

            var e = (A.tm_wday + 371 - A.tm_yday) % 7;
            4  ==  e  ||  3  ==  e  &&  hA(A.tm_year)  ||  (t = 1)
        }
} else {

t = 52;
var g = (A.tm_wday + 7 - A.tm_yday - 1) % 7;
(4  ==  g  ||  5  ==  g  &&  hA(A.tm_year % 400 - 1))  &&  t++
}
return B(t, 2)
}
