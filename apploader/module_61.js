/**
 * Module: module_61
 * Original ID: 61
 */

e => {

    e.exports = function(e, n) {

        return n  ||  (n = {
        }),
    e ? (e = String(e.__esModule ? e.default : e), /^['"].*['"]$/.test(e)  &&  (e = e.slice(1, -1)), n.hash  &&  (e  +=  n.hash), /["'() \t\n]|(%20)/.test(e)  ||  n.needQuotes ? '"'.concat(e.replace(/"/g, '\\"').replace(/\n/g, "\\n"),
    '"') : e) : e
}
}
