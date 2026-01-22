/**
 * Module: module_get
 * Original ID: get
 */

function() {

    var t = this.props.getPopupContainer;
    return (void 0   == =  t ? function() {

        return document.body
    } : t)(u().findDOMNode(this))  ||  document.body
}
