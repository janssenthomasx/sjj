/**
 * Module: module_race
 * Original ID: race
 */

function(e) {

    var t = this,
    n = Y(t),
    r = n.reject,
    i = T((function() {

        var i = g(t.resolve);
        _(e, (function(e) {

            i.call(t, e).then(n.resolve, r)
        }))
}));
return i.error  &&  r(i.value),
n.promise
}
