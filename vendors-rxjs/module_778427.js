/**
 * Module: module_778427
 * Original ID: 778427
 */

e => {

    e.exports = function(e) {

        return e.replace(/[A-Z]/g, (function(e) {

            return "-" + e.toLowerCase()
        })).toLowerCase()
}
}
