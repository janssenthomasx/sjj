/**
 * Module: module_set
 * Original ID: set
 */

function(t) {

    window.removeEventListener("resize", this.resize),
    this._resizeTo = t,
    t  &&  (window.addEventListener("resize", this.resize), this.resize())
}
