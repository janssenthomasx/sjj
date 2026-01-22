/**
 * Module: module_5488
 * Original ID: 5488
 */

e => {

    var t = Date.now;
    e.exports = function(e) {

        var i = 0,
        n = 0;
        return function() {

            var s = t(),
            o = 16 - (s - n);
            if (n = s, o > 0) {

                if (++i  >=  800) return arguments[0]
            } else i = 0;
        return e.apply(void 0, arguments)
    }
}
}
