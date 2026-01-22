/**
 * Module: module_115536
 * Original ID: 115536
 */

A => {

    A.exports = function(A, t, e) {

        switch (e.length) {

            case 0:
            return A.call(t);
            case 1:
            return A.call(t, e[0]);
            case 2:
            return A.call(t, e[0], e[1]);
            case 3:
            return A.call(t, e[0], e[1], e[2])
        }
    return A.apply(t, e)
}
}
