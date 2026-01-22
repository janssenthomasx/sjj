/**
 * Module: module_rebuild
 * Original ID: rebuild
 */

function(e) {

    if ("boolean"  ==  typeof e  &&  (this._rebuild = e), this._rebuild) {

        var t = this,
        r = 0,
        i = this.dom.leading * new n.Number(this.attr("font-size"));
        this.lines().each((function() {

            this.dom.newLined  &&  (t.textPath()  ||  this.attr("x", t.attr("x")), "\n"  ==  this.text() ? r  +=  i : (this.attr("dy", i + r), r = 0))
        })),
    this.fire("rebuild")
}
return this
}
