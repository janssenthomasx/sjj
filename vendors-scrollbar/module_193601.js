/**
 * Module: module_193601
 * Original ID: 193601
 */

e => {

    "use strict";
    e.exports = function() {

        function e() {

            return Math.floor(65536 * (1 + Math.random())).toString(16).substring(1)
        }
    return function() {

        return e() + e() + "-" + e() + "-" + e() + "-" + e() + "-" + e() + e() + e()
    }
}()
}
