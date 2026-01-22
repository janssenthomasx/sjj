/**
 * Module: module_178946
 * Original ID: 178946
 */

e => {

    e.exports = function() {

        for (var e = arguments.length, n = [], t = 0; t < e; t++) n[t] = arguments[t];
        if (0  ! ==   (n = n.filter((function(e) {

            return null  !=  e
        }))).length) return 1   == =  n.length ? n[0] : n.reduce((function(e, n) {

        return function() {

            e.apply(this, arguments), n.apply(this, arguments)
        }
}))
}
}
