/**
 * Module: module_commonjs
 * Original ID: commonjs
 */

function() {

    var g = [],
    I = objects.keys(options.dependencies),
    i = arrays.map(I, (function(A) {

        return A + ' = require("' + js.stringEscape(options.dependencies[A]) + '")'
    }));
return g.push([t(), "", '"use strict";
    ', ""].join("\n")),
i.length > 0  &&  (g.push("var " + i.join(", ") + ";
"), g.push("")),
g.push([A, "", "module.exports = " + e() + ";
    ", ""].join("\n")),
g.join("\n")
}
