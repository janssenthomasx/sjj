/**
 * Module: module_121391
 * Original ID: 121391
 */

(e, t, r) => {

    var a = r(699934);
    e.exports = function(e, t) {

        if (e) {

            if ("string"  ==  typeof e) return a(e, t);
            var r = {
            }.toString.call(e).slice(8, -1);
        return "Object"   == =  r  &&  e.constructor  &&  (r = e.constructor.name),
        "Map"   == =  r  ||  "Set"   == =  r ? Array.from(e) : "Arguments"   == =  r  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? a(e, t) : void 0
    }
},
e.exports.__esModule = !0,
e.exports.default = e.exports
}
