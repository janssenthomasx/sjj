/**
 * Module: module_toPixels
 * Original ID: toPixels
 */

function(e) {

    if (!a.hasValue()) return 0;
    var i = a.value + "";
    return i.match(/em$/) ? a.numValue() * this.EM(e) : i.match(/ex$/) ? a.numValue() * this.EM(e) / 2 : i.match(/px$/) ? a.numValue() : i.match(/pt$/) ? 1.25 * a.numValue() : i.match(/pc$/) ? 15 * a.numValue() : i.match(/cm$/) ? a.numValue() * this.DPI(e) / 2.54 : i.match(/mm$/) ? a.numValue() * this.DPI(e) / 25.4 : i.match(/in$/) ? a.numValue() * this.DPI(e) : i.match(/%$/) ? a.numValue() * t.ViewPort.ComputeSize(e) : a.numValue()
}
