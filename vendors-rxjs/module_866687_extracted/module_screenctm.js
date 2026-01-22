/**
 * Module: module_screenCTM
 * Original ID: screenCTM
 */

function() {

    if (this instanceof n.Nested) {

        var e = this.rect(1, 1),
        t = e.node.getScreenCTM();
        return e.remove(),
        new n.Matrix(t)
    }
return new n.Matrix(this.node.getScreenCTM())
}
