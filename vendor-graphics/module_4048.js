/**
 * Module: module_4048
 * Original ID: 4048
 */

(t, r, e) => {

    "use strict";
    var n = e(1921),
    i = e(2645);
    /*!
    * @pixi/mixin-get-global-position - v5.2.4
    * Compiled Sun,
    03 May 2020 22:38:52 UTC
    *
    * @pixi/mixin-get-global-position is licensed under the MIT License.
    * http://www.opensource.org/licenses/mit-license
    */
    n.DisplayObject.prototype.getGlobalPosition = function(t, r) {

        return void 0   == =  t  &&  (t = new i.Point),
        void 0   == =  r  &&  (r = !1),
        this.parent ? this.parent.toGlobal(this.position, t, r) : (t.x = this.position.x, t.y = this.position.y),
        t
    }
}
