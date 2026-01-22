/**
 * Module: module_1347
 * Original ID: 1347
 */

(t, r, e) => {

    "use strict";
    var n = e(1921);
    /*!
    * @pixi/mixin-get-child-by-name - v5.2.4
    * Compiled Sun,
    03 May 2020 22:38:52 UTC
    *
    * @pixi/mixin-get-child-by-name is licensed under the MIT License.
    * http://www.opensource.org/licenses/mit-license
    */
    n.DisplayObject.prototype.name = null,
    n.Container.prototype.getChildByName = function(t) {

        for (var r = 0; r < this.children.length; r++)
        if (this.children[r].name   == =  t) return this.children[r];
        return null
    }
}
