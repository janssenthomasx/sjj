/**
 * Module: module_toString
 * Original ID: toString
 */

function() {

    return XMLSerializer ? (new XMLSerializer).serializeToString(this.domDocument) : ""
}
