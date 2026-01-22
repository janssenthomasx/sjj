/**
 * Module: module_60715
 * Original ID: 60715
 */

(e, t, o) => {

    var i = o(87524),
    n = o(81482).RegExp;
    e.exports = i((function () {

        var e = n("(?<a>b)", "g");
        return "b"  ! ==   e.exec("b").groups.a  ||  "bc"  ! ==   "b".replace(e, "$<a>c")
    }))
}
