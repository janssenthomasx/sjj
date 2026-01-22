/**
 * Module: module_umd
 * Original ID: umd
 */

function() {

    var g = [],
    I = objects.values(options.dependencies),
    i = objects.keys(options.dependencies),
    o = "[" + arrays.map(I, (function(A) {

            return '"' + js.stringEscape(A) + '"'
        })).join(", ") + "]",
r = arrays.map(I, (function(A) {

    return 'require("' + js.stringEscape(A) + '")'
})).join(", "),
C = i.join(", ");
return g.push([t(), "(function(root, factory) {
        ", ' if (typeof define   == =  "function"  &&  define.amd) {
            ', " define(" + o + ", factory);
            ", '
        } else if (typeof module   == =  "object"  &&  module.exports) {
        ', " module.exports = factory(" + r + ");
        "].join("\n")),
    null  ! ==   options.exportVar  &&  g.push(["
    } else {
    ", " root." + options.exportVar + " = factory();
    "].join("\n")),
g.push(["
}", "
})(this, function(" + C + ") {
", ' "use strict";
', "", indent2(A), "", indent2("return " + e() + ";
"), "
});
", ""].join("\n")),
g.join("\n")
}
