/**
 * Module: module_900
 * Original ID: 900
 */

(e, n) => {

    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = function(e, n) {

    var t = '<div id="logining-popup">\n <div id="main">\n <div class="left">\n <img class="left-bg" src="https://g.alicdn.com/tpsjj/homestyler-sso-assets/image/loginillustration.jpg" />\n <a href="https://www.shejijia.com/design/3d" target="_blank" class="get-more-a">\n <span class="get-more-span">了解更多</span>\n <img src="https://3d-assets.shejijia.com/v2/image/more-right.png" class="get-more-img">\n </a>\n </div>\n <div class="right">\n <div class="title">欢迎来到居然设计家</div>\n <button class="taobao-loginBtn">\n 工作台帐号登录\n </button>\n </div>\n </div>\n </div>';
    n  ||  (t = '<div id="logining-popup-tip">\n <div id="main">\n <div class="img">\n <img src="https://dev.g.alicdn.com/tpsjj/homestyler-sso-assets/image/redirect.svg" />\n </div>\n <div class="content">\n <div>Oops! 您进入了一片未知领域</div>\n <div>请回到自己的工作台，重新进入3D编辑工具哦</div>\n </div>\n </div>\n </div>'),
    e.innerHTML = t,
    n  &&  document.querySelector(".taobao-loginBtn").addEventListener("click", function() {

        var e = window.screen.width,
        t = window.screen.height,
        o = 1120,
        i = 175,
        r = 150;
        e > o  &&  (i = (e - o) / 2), t > 620  &&  (r = (t - 620) / 2), window.open(n, "taobaoLoginWindow", "width=".concat(o, ", \n height=").concat(620, ", \n left=").concat(i, ", \n top=").concat(r, ", \n toolbar=no, \n menubar=no, \n scrollbars=no, \n resizable=no, \n location=no, \n status=no, \n z-look=true"))
    }, !1)
}
}
