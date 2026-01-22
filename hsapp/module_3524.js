/**
 * Module: module_3524
 * Original ID: 3524
 */

e => {

    e.exports = function(e, t, i) {

        switch (i.length) {

            case 0:
            return e.call(t);
            case 1:
            return e.call(t, i[0]);
            case 2:
            return e.call(t, i[0], i[1]);
            case 3:
            return e.call(t, i[0], i[1], i[2])
        }
    return e.apply(t, i)
}
}
