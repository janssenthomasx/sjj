/**
 * Module: module_value
 * Original ID: value
 */

function() {

    var e;
    this.setupWrapperElement(),
    this.addEventToQueue(g, {

        cursor: this.options.cursor
    }, !0),
this.addEventToQueue(c, null, !0),
!window  ||  window.___TYPEWRITER_JS_STYLES_ADDED___  ||  this.options.skipAddStyles  ||  ((e = document.createElement("style")).appendChild(document.createTextNode(".Typewriter__cursor{
    -webkit-animation:Typewriter-cursor 1s infinite;
    animation:Typewriter-cursor 1s infinite;
    margin-left:1px
}@-webkit-keyframes Typewriter-cursor{
0%{
    opacity:0
}50%{
opacity:1
}100%{
opacity:0
}}@keyframes Typewriter-cursor{
0%{
    opacity:0
}50%{
opacity:1
}100%{
opacity:0
}}")), document.head.appendChild(e), window.___TYPEWRITER_JS_STYLES_ADDED___ = !0),
!0   == =  this.options.autoStart  &&  this.options.strings  &&  this.typeOutAllStrings().start()
}
