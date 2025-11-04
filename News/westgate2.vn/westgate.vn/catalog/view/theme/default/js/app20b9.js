var elem = document.documentElement;
function openFullscreen() {
  elem.requestFullscreen
    ? elem.requestFullscreen()
    : elem.webkitRequestFullscreen
    ? elem.webkitRequestFullscreen()
    : elem.msRequestFullscreen && elem.msRequestFullscreen();
}
function closeFullscreen() {
  document.exitFullscreen
    ? document.exitFullscreen()
    : document.webkitExitFullscreen
    ? document.webkitExitFullscreen()
    : document.msExitFullscreen && document.msExitFullscreen();
}
function BackgroundNode(e) {
  var o = e.node,
    s = e.loadedClassName,
    n = o.getAttribute("data-background");
  return {
    node: o,
    load: function (e) {
      var t,
        i = new Image();
      (i.onload =
        ((t = e),
        void requestAnimationFrame(function () {
          (o.style.backgroundImage = "url(".concat(n, ")")),
            o.classList.add(s),
            t();
        }))),
        (i.src = n);
    },
  };
}
!(function (e, o) {
  "use strict";
  "function" != typeof e.CustomEvent &&
    ((e.CustomEvent = function (e, t) {
      t = t || { bubbles: !1, cancelable: !1, detail: void 0 };
      var i = o.createEvent("CustomEvent");
      return i.initCustomEvent(e, t.bubbles, t.cancelable, t.detail), i;
    }),
    (e.CustomEvent.prototype = e.Event.prototype)),
    o.addEventListener("touchstart", i, !1),
    o.addEventListener("touchmove", d, !1),
    o.addEventListener("touchend", t, !1),
    o.addEventListener("mousedown", i, !1),
    o.addEventListener("mousemove", d, !1),
    o.addEventListener("mouseup", t, !1);
  var s = null,
    n = null,
    a = null,
    r = null,
    l = null,
    c = null;
  function t(e) {
    var t, i, o;
    c === e.target &&
      ((e = parseInt(c.getAttribute("data-swipe-threshold") || "20", 10)),
      (t = parseInt(c.getAttribute("data-swipe-timeout") || "500", 10)),
      (i = Date.now() - l),
      (o = ""),
      Math.abs(a) > Math.abs(r)
        ? Math.abs(a) > e && i < t && (o = 0 < a ? "swipeleft" : "swiperight")
        : Math.abs(r) > e && i < t && (o = 0 < r ? "swipeup" : "swipedown"),
      "" !== o &&
        c.dispatchEvent(new CustomEvent(o, { bubbles: !0, cancelable: !0 })),
      (l = n = s = null));
  }
  function i(e) {
    "true" !== e.target.getAttribute("data-swipe-ignore") &&
      ((c = e.target),
      (l = Date.now()),
      (s = (e.touches ? e.touches[0] : e).clientX),
      (n = (e.touches ? e.touches[0] : e).clientY),
      (r = a = 0));
  }
  function d(e) {
    var t;
    s &&
      n &&
      ((t = (e.touches ? e.touches[0] : e).clientX),
      (e = (e.touches ? e.touches[0] : e).clientY),
      (a = s - t),
      (r = n - e));
  }
})(window, document),
  !(function (e, o) {
    "use strict";
    "function" != typeof e.CustomEvent &&
      ((e.CustomEvent = function (e, t) {
        t = t || { bubbles: !1, cancelable: !1, detail: void 0 };
        var i = o.createEvent("CustomEvent");
        return i.initCustomEvent(e, t.bubbles, t.cancelable, t.detail), i;
      }),
      (e.CustomEvent.prototype = e.Event.prototype)),
      o.addEventListener("touchstart", i, !1),
      o.addEventListener("touchmove", d, !1),
      o.addEventListener("touchend", t, !1),
      o.addEventListener("mousedown", i, !1),
      o.addEventListener("mousemove", d, !1),
      o.addEventListener("mouseup", t, !1);
    var s = null,
      n = null,
      a = null,
      r = null,
      l = null,
      c = null;
    function t(e) {
      var t, i, o;
      c === e.target &&
        ((e = parseInt(c.getAttribute("data-swipe-threshold") || "20", 10)),
        (t = parseInt(c.getAttribute("data-swipe-timeout") || "500", 10)),
        (i = Date.now() - l),
        (o = ""),
        Math.abs(a) > Math.abs(r)
          ? Math.abs(a) > e && i < t && (o = 0 < a ? "swipeleft" : "swiperight")
          : Math.abs(r) > e && i < t && (o = 0 < r ? "swipeup" : "swipedown"),
        "" !== o &&
          c.dispatchEvent(new CustomEvent(o, { bubbles: !0, cancelable: !0 })),
        (l = n = s = null));
    }
    function i(e) {
      "true" !== e.target.getAttribute("data-swipe-ignore") &&
        ((c = e.target),
        (l = Date.now()),
        (s = (e.touches ? e.touches[0] : e).clientX),
        (n = (e.touches ? e.touches[0] : e).clientY),
        (r = a = 0));
    }
    function d(e) {
      var t;
      s &&
        n &&
        ((t = (e.touches ? e.touches[0] : e).clientX),
        (e = (e.touches ? e.touches[0] : e).clientY),
        (a = s - t),
        (r = n - e));
    }
  })(window, document),
  !(function (n) {
    function t(e, t, i, o) {
      var t = e.text().split(t),
        s = "";
      t.length &&
        (n(t).each(function (e, t) {
          s += '<span class="' + i + (e + 1) + '">' + t + "</span>" + o;
        }),
        e.empty().append(s));
    }
    var i = {
      init: function () {
        return this.each(function () {
          t(n(this), "", "char", "");
        });
      },
      words: function () {
        return this.each(function () {
          t(n(this), " ", "word", " ");
        });
      },
      lines: function () {
        return this.each(function () {
          var e = "eefec303079ad17405c889e092e105b0";
          t(n(this).children("br").replaceWith(e).end(), e, "line", "");
        });
      },
    };
    n.fn.lettering = function (e) {
      return e && i[e]
        ? i[e].apply(this, [].slice.call(arguments, 1))
        : "letters" !== e && e
        ? (n.error("Method " + e + " does not exist on jQuery.lettering"), this)
        : i.init.apply(this, [].slice.call(arguments, 0));
    };
  })(jQuery),
  !(function (n) {
    (n.easing.jswing = n.easing.swing),
      n.extend(n.easing, {
        def: "easeOutQuad",
        swing: function (e, t, i, o, s) {
          return n.easing[n.easing.def](e, t, i, o, s);
        },
        easeInQuad: function (e, t, i, o, s) {
          return o * (t /= s) * t + i;
        },
        easeOutQuad: function (e, t, i, o, s) {
          return -o * (t /= s) * (t - 2) + i;
        },
        easeInOutQuad: function (e, t, i, o, s) {
          return (t /= s / 2) < 1
            ? (o / 2) * t * t + i
            : (-o / 2) * (--t * (t - 2) - 1) + i;
        },
        easeInCubic: function (e, t, i, o, s) {
          return o * (t /= s) * t * t + i;
        },
        easeOutCubic: function (e, t, i, o, s) {
          return o * ((t = t / s - 1) * t * t + 1) + i;
        },
        easeInOutCubic: function (e, t, i, o, s) {
          return (t /= s / 2) < 1
            ? (o / 2) * t * t * t + i
            : (o / 2) * ((t -= 2) * t * t + 2) + i;
        },
        easeInQuart: function (e, t, i, o, s) {
          return o * (t /= s) * t * t * t + i;
        },
        easeOutQuart: function (e, t, i, o, s) {
          return -o * ((t = t / s - 1) * t * t * t - 1) + i;
        },
        easeInOutQuart: function (e, t, i, o, s) {
          return (t /= s / 2) < 1
            ? (o / 2) * t * t * t * t + i
            : (-o / 2) * ((t -= 2) * t * t * t - 2) + i;
        },
        easeInQuint: function (e, t, i, o, s) {
          return o * (t /= s) * t * t * t * t + i;
        },
        easeOutQuint: function (e, t, i, o, s) {
          return o * ((t = t / s - 1) * t * t * t * t + 1) + i;
        },
        easeInOutQuint: function (e, t, i, o, s) {
          return (t /= s / 2) < 1
            ? (o / 2) * t * t * t * t * t + i
            : (o / 2) * ((t -= 2) * t * t * t * t + 2) + i;
        },
        easeInSine: function (e, t, i, o, s) {
          return -o * Math.cos((t / s) * (Math.PI / 2)) + o + i;
        },
        easeOutSine: function (e, t, i, o, s) {
          return o * Math.sin((t / s) * (Math.PI / 2)) + i;
        },
        easeInOutSine: function (e, t, i, o, s) {
          return (-o / 2) * (Math.cos((Math.PI * t) / s) - 1) + i;
        },
        easeInExpo: function (e, t, i, o, s) {
          return 0 == t ? i : o * Math.pow(2, 10 * (t / s - 1)) + i;
        },
        easeOutExpo: function (e, t, i, o, s) {
          return t == s ? i + o : o * (1 - Math.pow(2, (-10 * t) / s)) + i;
        },
        easeInOutExpo: function (e, t, i, o, s) {
          return 0 == t
            ? i
            : t == s
            ? i + o
            : (t /= s / 2) < 1
            ? (o / 2) * Math.pow(2, 10 * (t - 1)) + i
            : (o / 2) * (2 - Math.pow(2, -10 * --t)) + i;
        },
        easeInCirc: function (e, t, i, o, s) {
          return -o * (Math.sqrt(1 - (t /= s) * t) - 1) + i;
        },
        easeOutCirc: function (e, t, i, o, s) {
          return o * Math.sqrt(1 - (t = t / s - 1) * t) + i;
        },
        easeInOutCirc: function (e, t, i, o, s) {
          return (t /= s / 2) < 1
            ? (-o / 2) * (Math.sqrt(1 - t * t) - 1) + i
            : (o / 2) * (Math.sqrt(1 - (t -= 2) * t) + 1) + i;
        },
        easeInElastic: function (e, t, i, o, s) {
          var n = 1.70158,
            a = 0,
            r = o;
          return 0 == t
            ? i
            : 1 == (t /= s)
            ? i + o
            : ((a = a || 0.3 * s),
              (n =
                r < Math.abs(o)
                  ? ((r = o), a / 4)
                  : (a / (2 * Math.PI)) * Math.asin(o / r)),
              -(
                r *
                Math.pow(2, 10 * --t) *
                Math.sin(((t * s - n) * (2 * Math.PI)) / a)
              ) + i);
        },
        easeOutElastic: function (e, t, i, o, s) {
          var n = 1.70158,
            a = 0,
            r = o;
          return 0 == t
            ? i
            : 1 == (t /= s)
            ? i + o
            : ((a = a || 0.3 * s),
              (n =
                r < Math.abs(o)
                  ? ((r = o), a / 4)
                  : (a / (2 * Math.PI)) * Math.asin(o / r)),
              r *
                Math.pow(2, -10 * t) *
                Math.sin(((t * s - n) * (2 * Math.PI)) / a) +
                o +
                i);
        },
        easeInOutElastic: function (e, t, i, o, s) {
          var n = 1.70158,
            a = 0,
            r = o;
          return 0 == t
            ? i
            : 2 == (t /= s / 2)
            ? i + o
            : ((a = a || s * (0.3 * 1.5)),
              (n =
                r < Math.abs(o)
                  ? ((r = o), a / 4)
                  : (a / (2 * Math.PI)) * Math.asin(o / r)),
              t < 1
                ? r *
                    Math.pow(2, 10 * --t) *
                    Math.sin(((t * s - n) * (2 * Math.PI)) / a) *
                    -0.5 +
                  i
                : r *
                    Math.pow(2, -10 * --t) *
                    Math.sin(((t * s - n) * (2 * Math.PI)) / a) *
                    0.5 +
                  o +
                  i);
        },
        easeInBack: function (e, t, i, o, s, n) {
          return (
            o * (t /= s) * t * (((n = null == n ? 1.70158 : n) + 1) * t - n) + i
          );
        },
        easeOutBack: function (e, t, i, o, s, n) {
          return (
            o *
              ((t = t / s - 1) *
                t *
                (((n = null == n ? 1.70158 : n) + 1) * t + n) +
                1) +
            i
          );
        },
        easeInOutBack: function (e, t, i, o, s, n) {
          return (
            null == n && (n = 1.70158),
            (t /= s / 2) < 1
              ? (o / 2) * (t * t * ((1 + (n *= 1.525)) * t - n)) + i
              : (o / 2) * ((t -= 2) * t * ((1 + (n *= 1.525)) * t + n) + 2) + i
          );
        },
        easeInBounce: function (e, t, i, o, s) {
          return o - n.easing.easeOutBounce(e, s - t, 0, o, s) + i;
        },
        easeOutBounce: function (e, t, i, o, s) {
          return (t /= s) < 1 / 2.75
            ? o * (7.5625 * t * t) + i
            : t < 2 / 2.75
            ? o * (7.5625 * (t -= 1.5 / 2.75) * t + 0.75) + i
            : t < 2.5 / 2.75
            ? o * (7.5625 * (t -= 2.25 / 2.75) * t + 0.9375) + i
            : o * (7.5625 * (t -= 2.625 / 2.75) * t + 0.984375) + i;
        },
        easeInOutBounce: function (e, t, i, o, s) {
          return t < s / 2
            ? 0.5 * n.easing.easeInBounce(e, 2 * t, 0, o, s) + i
            : 0.5 * n.easing.easeOutBounce(e, 2 * t - s, 0, o, s) + 0.5 * o + i;
        },
      });
  })(jQuery),
  !(function (e) {
    "function" == typeof define && define.amd
      ? define(["jquery"], e)
      : "object" == typeof exports
      ? (module.exports = e)
      : e(jQuery);
  })(function (r) {
    var l,
      c,
      e = ["wheel", "mousewheel", "DOMMouseScroll", "MozMousePixelScroll"],
      t =
        "onwheel" in window.document || 9 <= window.document.documentMode
          ? ["wheel"]
          : ["mousewheel", "DomMouseScroll", "MozMousePixelScroll"],
      d = Array.prototype.slice;
    if (r.event.fixHooks)
      for (var i = e.length; i; ) r.event.fixHooks[e[--i]] = r.event.mouseHooks;
    var h = (r.event.special.mousewheel = {
      version: "3.1.12",
      setup: function () {
        if (this.addEventListener)
          for (var e = t.length; e; )
            this.addEventListener(t[--e], o, { passive: !1 });
        else this.onmousewheel = o;
        r.data(this, "mousewheel-line-height", h.getLineHeight(this)),
          r.data(this, "mousewheel-page-height", h.getPageHeight(this));
      },
      teardown: function () {
        if (this.removeEventListener)
          for (var e = t.length; e; )
            this.removeEventListener(t[--e], o, { passive: !1 });
        else this.onmousewheel = null;
        r.removeData(this, "mousewheel-line-height"),
          r.removeData(this, "mousewheel-page-height");
      },
      getLineHeight: function (e) {
        var e = r(e),
          t = e["offsetParent" in r.fn ? "offsetParent" : "parent"]();
        return (
          t.length || (t = r("body")),
          parseInt(t.css("fontSize"), 10) ||
            parseInt(e.css("fontSize"), 10) ||
            16
        );
      },
      getPageHeight: function (e) {
        return r(e).height();
      },
      settings: { adjustOldDeltas: !0, normalizeOffset: !0 },
    });
    function o(e) {
      var t,
        i = e || window.event,
        o = d.call(arguments, 1),
        s = 0,
        n = 0,
        a = 0;
      if (
        (((e = r.event.fix(i)).type = "mousewheel"),
        "detail" in i && (a = -1 * i.detail),
        "wheelDelta" in i && (a = i.wheelDelta),
        "wheelDeltaY" in i && (a = i.wheelDeltaY),
        "wheelDeltaX" in i && (n = -1 * i.wheelDeltaX),
        "axis" in i && i.axis === i.HORIZONTAL_AXIS && ((n = -1 * a), (a = 0)),
        (s = 0 === a ? n : a),
        "deltaY" in i && (s = a = -1 * i.deltaY),
        "deltaX" in i && ((n = i.deltaX), 0 === a && (s = -1 * n)),
        0 !== a || 0 !== n)
      )
        return (
          1 === i.deltaMode
            ? ((s *= t = r.data(this, "mousewheel-line-height")),
              (a *= t),
              (n *= t))
            : 2 === i.deltaMode &&
              ((s *= t = r.data(this, "mousewheel-page-height")),
              (a *= t),
              (n *= t)),
          (t = Math.max(Math.abs(a), Math.abs(n))),
          (!c || t < c) && p(i, (c = t)) && (c /= 40),
          p(i, t) && ((s /= 40), (n /= 40), (a /= 40)),
          (s = Math[1 <= s ? "floor" : "ceil"](s / c)),
          (n = Math[1 <= n ? "floor" : "ceil"](n / c)),
          (a = Math[1 <= a ? "floor" : "ceil"](a / c)),
          h.settings.normalizeOffset &&
            this.getBoundingClientRect &&
            ((i = this.getBoundingClientRect()),
            (e.offsetX = e.clientX - i.left),
            (e.offsetY = e.clientY - i.top)),
          (e.deltaX = n),
          (e.deltaY = a),
          (e.deltaFactor = c),
          (e.deltaMode = 0),
          o.unshift(e, s, n, a),
          l && window.clearTimeout(l),
          (l = window.setTimeout(u, 200)),
          (r.event.dispatch || r.event.handle).apply(this, o)
        );
    }
    function u() {
      c = null;
    }
    function p(e, t) {
      return (
        h.settings.adjustOldDeltas && "mousewheel" === e.type && t % 120 == 0
      );
    }
    r.fn.extend({
      mousewheel: function (e) {
        return e ? this.on("mousewheel", e) : this.trigger("mousewheel");
      },
      unmousewheel: function (e) {
        return this.off("mousewheel", e);
      },
    });
  }),
  !(function (o) {
    function s(e) {
      var t = e.data("_ARS_data");
      return (
        t ||
          e.data(
            "_ARS_data",
            (t = { rotateUnits: "deg", scale: 1, rotate: 0 })
          ),
        t
      );
    }
    function n(e, t) {
      e.css(
        "transform",
        "rotate(" +
          t.rotate +
          t.rotateUnits +
          ") scale(" +
          t.scale +
          "," +
          t.scale +
          ")"
      );
    }
    (o.fn.rotate = function (e) {
      var t = o(this),
        i = s(t);
      return void 0 === e
        ? i.rotate + i.rotateUnits
        : ((e = e.toString().match(/^(-?\d+(\.\d+)?)(.+)?$/)) &&
            (e[3] && (i.rotateUnits = e[3]), (i.rotate = e[1]), n(t, i)),
          this);
    }),
      (o.fn.scale = function (e) {
        var t = o(this),
          i = s(t);
        return void 0 === e ? i.scale : ((i.scale = e), n(t, i), this);
      });
    var e = o.fx.prototype.cur,
      i =
        ((o.fx.prototype.cur = function () {
          return "rotate" == this.prop
            ? parseFloat(o(this.elem).rotate())
            : "scale" == this.prop
            ? parseFloat(o(this.elem).scale())
            : e.apply(this, arguments);
        }),
        (o.fx.step.rotate = function (e) {
          var t = s(o(e.elem));
          o(e.elem).rotate(e.now + t.rotateUnits);
        }),
        (o.fx.step.scale = function (e) {
          o(e.elem).scale(e.now);
        }),
        o.fn.animate);
    o.fn.animate = function (e) {
      var t;
      return (
        void 0 !== e.rotate &&
          ((t = e.rotate
            .toString()
            .match(/^(([+-]=)?(-?\d+(\.\d+)?))(.+)?$/)) &&
            t[5] &&
            (s(o(this)).rotateUnits = t[5]),
          (e.rotate = t[1])),
        i.apply(this, arguments)
      );
    };
  })(jQuery),
  !(function (a) {
    "use strict";
    function i() {
      return !1;
    }
    function n(e, t) {
      return (
        (this.settings = t),
        (this.el = e),
        (this.$el = a(e)),
        this._initElements(),
        this
      );
    }
    var e = "draptouch-active";
    window.requestAnimationFrame ||
      (window.requestAnimationFrame =
        window.webkitRequestAnimationFrame ||
        window.mozRequestAnimationFrame ||
        window.oRequestAnimationFrame ||
        window.msRequestAnimationFrame ||
        function (e, t) {
          window.setTimeout(e, 1e3 / 60);
        }),
      (a.support = a.support || {}),
      a.extend(a.support, { touch: "ontouchend" in document });
    (n.DATA_KEY = "draptouch"),
      (n.DEFAULTS = {
        cursor: "",
        decelerate: !0,
        triggerHardware: !0,
        threshold: 0,
        y: !0,
        x: !0,
        slowdown: 0.9,
        maxvelocity: 60,
        throttleFPS: 80,
        movingClass: {
          up: "draptouch-moving-up",
          down: "draptouch-moving-down",
          left: "draptouch-moving-left",
          right: "draptouch-moving-right",
        },
        deceleratingClass: {
          up: "draptouch-decelerating-up",
          down: "draptouch-decelerating-down",
          left: "draptouch-decelerating-left",
          right: "draptouch-decelerating-right",
        },
      }),
      (n.prototype.start = function (e) {
        (this.settings = a.extend(this.settings, e)),
          (this.velocity = e.velocity || this.velocity),
          (this.velocityY = e.velocityY || this.velocityY),
          (this.settings.decelerate = !1),
          this._move();
      }),
      (n.prototype.end = function () {
        this.settings.decelerate = !0;
      }),
      (n.prototype.stop = function () {
        (this.velocity = 0),
          (this.velocityY = 0),
          (this.settings.decelerate = !0),
          a.isFunction(this.settings.stopped) &&
            this.settings.stopped.call(this);
      }),
      (n.prototype.detach = function () {
        this._detachListeners(), this.$el.removeClass(e).css("cursor", "");
      }),
      (n.prototype.attach = function () {
        this.$el.hasClass(e) ||
          (this._attachListeners(this.$el),
          this.$el.addClass(e).css("cursor", this.settings.cursor));
      }),
      (n.prototype._initElements = function () {
        this.$el.addClass(e),
          a.extend(this, {
            xpos: null,
            prevXPos: !1,
            ypos: null,
            prevYPos: !1,
            mouseDown: !1,
            throttleTimeout: 1e3 / this.settings.throttleFPS,
            lastMove: null,
            elementFocused: null,
          }),
          (this.velocity = 0),
          (this.velocityY = 0),
          a(document)
            .mouseup(a.proxy(this._resetMouse, this))
            .click(a.proxy(this._resetMouse, this)),
          this._initEvents(),
          this.$el.css("cursor", this.settings.cursor),
          this.settings.triggerHardware &&
            this.$el.css({
              "-webkit-transform": "translate3d(0,0,0)",
              "-webkit-perspective": "1000",
              "-webkit-backface-visibility": "hidden",
            });
      }),
      (n.prototype._initEvents = function () {
        var i = this;
        (this.settings.events = {
          touchStart: function (e) {
            var t;
            i._useTarget(e.target, e) &&
              ((t = e.originalEvent.touches[0]),
              (i.threshold = i._threshold(e.target, e)),
              i._start(t.clientX, t.clientY),
              e.stopPropagation());
          },
          touchMove: function (e) {
            var t;
            i.mouseDown &&
              ((t = e.originalEvent.touches[0]),
              i._inputmove(t.clientX, t.clientY),
              e.preventDefault && e.preventDefault());
          },
          inputDown: function (e) {
            i._useTarget(e.target, e) &&
              ((i.threshold = i._threshold(e.target, e)),
              i._start(e.clientX, e.clientY),
              (i.elementFocused = e.target),
              "IMG" === e.target.nodeName && e.preventDefault(),
              e.stopPropagation());
          },
          inputEnd: function (e) {
            i._useTarget(e.target, e) &&
              (i._end(),
              (i.elementFocused = null),
              e.preventDefault && e.preventDefault());
          },
          inputMove: function (e) {
            i.mouseDown &&
              (i._inputmove(e.clientX, e.clientY),
              e.preventDefault && e.preventDefault());
          },
          scroll: function (e) {
            a.isFunction(i.settings.moved) &&
              i.settings.moved.call(i, i.settings),
              e.preventDefault && e.preventDefault();
          },
          inputClick: function (e) {
            if (0 < Math.abs(i.velocity)) return e.preventDefault(), !1;
          },
          dragStart: function (e) {
            if (i._useTarget(e.target, e) && i.elementFocused) return !1;
          },
        }),
          this._attachListeners(this.$el, this.settings);
      }),
      (n.prototype._inputmove = function (e, t) {
        var i = this.$el;
        this.el;
        if (
          (!this.lastMove ||
            new Date() >
              new Date(this.lastMove.getTime() + this.throttleTimeout)) &&
          ((this.lastMove = new Date()),
          this.mouseDown && (this.xpos || this.ypos))
        ) {
          var o = e - this.xpos,
            s = t - this.ypos;
          if (0 < this.threshold) {
            var n = Math.sqrt(o * o + s * s);
            if (this.threshold > n) return;
            this.threshold = 0;
          }
          this.elementFocused &&
            (a(this.elementFocused).blur(),
            (this.elementFocused = null),
            i.focus()),
            (this.settings.decelerate = !1),
            (this.velocity = this.velocityY = 0);
          (n = this.scrollLeft()), (i = this.scrollTop());
          this.scrollLeft(this.settings.x ? n - o : n),
            this.scrollTop(this.settings.y ? i - s : i),
            (this.prevXPos = this.xpos),
            (this.prevYPos = this.ypos),
            (this.xpos = e),
            (this.ypos = t),
            this._calculateVelocities(),
            this._setMoveClasses(this.settings.movingClass),
            a.isFunction(this.settings.moved) &&
              this.settings.moved.call(this, this.settings);
        }
      }),
      (n.prototype._calculateVelocities = function () {
        (this.velocity = this._capVelocity(
          this.prevXPos - this.xpos,
          this.settings.maxvelocity
        )),
          (this.velocityY = this._capVelocity(
            this.prevYPos - this.ypos,
            this.settings.maxvelocity
          ));
      }),
      (n.prototype._end = function () {
        this.xpos &&
          this.prevXPos &&
          !1 === this.settings.decelerate &&
          ((this.settings.decelerate = !0),
          this._calculateVelocities(),
          (this.xpos = this.prevXPos = this.mouseDown = !1),
          this._move());
      }),
      (n.prototype._useTarget = function (e, t) {
        return (
          !a.isFunction(this.settings.filterTarget) ||
          !1 !== this.settings.filterTarget.call(this, e, t)
        );
      }),
      (n.prototype._threshold = function (e, t) {
        return a.isFunction(this.settings.threshold)
          ? this.settings.threshold.call(this, e, t)
          : this.settings.threshold;
      }),
      (n.prototype._start = function (e, t) {
        (this.mouseDown = !0),
          (this.velocity = this.prevXPos = 0),
          (this.velocityY = this.prevYPos = 0),
          (this.xpos = e),
          (this.ypos = t);
      }),
      (n.prototype._resetMouse = function () {
        (this.xpos = !1), (this.ypos = !1), (this.mouseDown = !1);
      }),
      (n.prototype._decelerateVelocity = function (e, t) {
        return 0 === Math.floor(Math.abs(e)) ? 0 : e * t;
      }),
      (n.prototype._capVelocity = function (e, t) {
        var i = e;
        return 0 < e ? t < e && (i = t) : e < 0 - t && (i = 0 - t), i;
      }),
      (n.prototype._setMoveClasses = function (e) {
        var t = this.settings,
          i = this.$el;
        i
          .removeClass(t.movingClass.up)
          .removeClass(t.movingClass.down)
          .removeClass(t.movingClass.left)
          .removeClass(t.movingClass.right)
          .removeClass(t.deceleratingClass.up)
          .removeClass(t.deceleratingClass.down)
          .removeClass(t.deceleratingClass.left)
          .removeClass(t.deceleratingClass.right),
          0 < this.velocity && i.addClass(e.right),
          this.velocity < 0 && i.addClass(e.left),
          0 < this.velocityY && i.addClass(e.down),
          this.velocityY < 0 && i.addClass(e.up);
      }),
      (n.prototype._move = function () {
        this.$el;
        var e = this.el,
          t = this,
          i = t.settings;
        i.x && 0 < e.scrollWidth
          ? (this.scrollLeft(this.scrollLeft() + this.velocity),
            0 < Math.abs(this.velocity) &&
              (this.velocity = i.decelerate
                ? t._decelerateVelocity(this.velocity, i.slowdown)
                : this.velocity))
          : (this.velocity = 0),
          i.y && 0 < e.scrollHeight
            ? (this.scrollTop(this.scrollTop() + this.velocityY),
              0 < Math.abs(this.velocityY) &&
                (this.velocityY = i.decelerate
                  ? t._decelerateVelocity(this.velocityY, i.slowdown)
                  : this.velocityY))
            : (this.velocityY = 0),
          t._setMoveClasses(i.deceleratingClass),
          a.isFunction(i.moved) && i.moved.call(this, i),
          0 < Math.abs(this.velocity) || 0 < Math.abs(this.velocityY)
            ? this.moving ||
              ((this.moving = !0),
              window.requestAnimationFrame(function () {
                (t.moving = !1), t._move();
              }))
            : t.stop();
      }),
      (n.prototype._getScroller = function () {
        var e = this.$el;
        return (e = this.$el.is("body") || this.$el.is("html") ? a(window) : e);
      }),
      (n.prototype.scrollLeft = function (e) {
        var t = this._getScroller();
        if ("number" != typeof e) return t.scrollLeft();
        t.scrollLeft(e), (this.settings.scrollLeft = e);
      }),
      (n.prototype.scrollTop = function (e) {
        var t = this._getScroller();
        if ("number" != typeof e) return t.scrollTop();
        t.scrollTop(e), (this.settings.scrollTop = e);
      }),
      (n.prototype._attachListeners = function () {
        var e = this.$el,
          t = this.settings;
        a.support.touch &&
          e
            .bind("touchstart", t.events.touchStart)
            .bind("touchend", t.events.inputEnd)
            .bind("touchmove", t.events.touchMove),
          e
            .mousedown(t.events.inputDown)
            .mouseup(t.events.inputEnd)
            .mousemove(t.events.inputMove),
          e
            .click(t.events.inputClick)
            .scroll(t.events.scroll)
            .bind("selectstart", i)
            .bind("dragstart", t.events.dragStart);
      }),
      (n.prototype._detachListeners = function () {
        var e = this.$el,
          t = this.settings;
        a.support.touch &&
          e
            .unbind("touchstart", t.events.touchStart)
            .unbind("touchend", t.events.inputEnd)
            .unbind("touchmove", t.events.touchMove),
          e
            .unbind("mousedown", t.events.inputDown)
            .unbind("mouseup", t.events.inputEnd)
            .unbind("mousemove", t.events.inputMove),
          e
            .unbind("click", t.events.inputClick)
            .unbind("scroll", t.events.scroll)
            .unbind("selectstart", i)
            .unbind("dragstart", t.events.dragStart);
      }),
      (a.DrapTouch = n),
      (a.fn.draptouch = function (o, s) {
        return this.each(function () {
          var e = a(this),
            t = e.data(n.DATA_KEY),
            i = a.extend({}, n.DEFAULTS, e.data(), "object" == typeof o && o);
          t || e.data(n.DATA_KEY, (t = new n(this, i))),
            "string" == typeof o && t[o](s);
        });
      });
  })(window.jQuery || window.Zepto),
  !(function (e, t) {
    "function" == typeof define && define.amd
      ? define(["exports"], t)
      : "undefined" != typeof exports
      ? t(exports)
      : (t((t = {})), (e.PinchZoom = t));
  })(this, function (e) {
    "use strict";
    Object.defineProperty(e, "__esModule", { value: !0 }),
      "function" != typeof Object.assign &&
        Object.defineProperty(Object, "assign", {
          value: function (e, t) {
            if (null == e)
              throw new TypeError("Cannot convert undefined or null to object");
            for (var i = Object(e), o = 1; o < arguments.length; o++) {
              var s = arguments[o];
              if (null != s)
                for (var n in s)
                  Object.prototype.hasOwnProperty.call(s, n) && (i[n] = s[n]);
            }
            return i;
          },
          writable: !0,
          configurable: !0,
        }),
      "function" != typeof Array.from &&
        (Array.from = function (e) {
          return [].slice.call(e);
        });
    function s(e, t) {
      var i = document.createEvent("HTMLEvents");
      i.initEvent(t, !0, !1), e.dispatchEvent(i);
    }
    (o.prototype = {
      defaults: {
        tapZoomFactor: 2,
        zoomOutFactor: 1.3,
        animationDuration: 300,
        maxZoom: 6,
        minZoom: 0.5,
        draggableUnzoomed: !0,
        lockDragAxis: !1,
        use2d: !0,
        zoomStartEventName: "pz_zoomstart",
        zoomUpdateEventName: "pz_zoomupdate",
        zoomEndEventName: "pz_zoomend",
        dragStartEventName: "pz_dragstart",
        dragUpdateEventName: "pz_dragupdate",
        dragEndEventName: "pz_dragend",
        doubleTapEventName: "pz_doubletap",
        verticalPadding: 0,
        horizontalPadding: 0,
      },
      handleDragStart: function (e) {
        s(this.el, this.options.dragStartEventName),
          this.stopAnimation(),
          (this.lastDragPosition = !1),
          (this.hasInteraction = !0),
          this.handleDrag(e);
      },
      handleDrag: function (e) {
        e = this.getTouches(e)[0];
        this.drag(e, this.lastDragPosition),
          (this.offset = this.sanitizeOffset(this.offset)),
          (this.lastDragPosition = e);
      },
      handleDragEnd: function () {
        s(this.el, this.options.dragEndEventName), this.end();
      },
      handleZoomStart: function (e) {
        s(this.el, this.options.zoomStartEventName),
          this.stopAnimation(),
          (this.lastScale = 1),
          (this.nthZoom = 0),
          (this.lastZoomCenter = !1),
          (this.hasInteraction = !0);
      },
      handleZoom: function (e, t) {
        var e = this.getTouchCenter(this.getTouches(e)),
          i = t / this.lastScale;
        (this.lastScale = t),
          (this.nthZoom += 1),
          3 < this.nthZoom &&
            (this.scale(i, e), this.drag(e, this.lastZoomCenter)),
          (this.lastZoomCenter = e);
      },
      handleZoomEnd: function () {
        s(this.el, this.options.zoomEndEventName), this.end();
      },
      handleDoubleTap: function (e) {
        var t = this.getTouches(e)[0],
          i = 1 < this.zoomFactor ? 1 : this.options.tapZoomFactor,
          o = this.zoomFactor,
          e = function (e) {
            this.scaleTo(o + e * (i - o), t);
          }.bind(this);
        this.hasInteraction ||
          ((this.isDoubleTap = !0),
          i < o && (t = this.getCurrentZoomCenter()),
          this.animate(this.options.animationDuration, e, this.swing),
          s(this.el, this.options.doubleTapEventName));
      },
      computeInitialOffset: function () {
        this.initialOffset = {
          x:
            -Math.abs(
              this.el.offsetWidth * this.getInitialZoomFactor() -
                this.container.offsetWidth
            ) / 2,
          y:
            -Math.abs(
              this.el.offsetHeight * this.getInitialZoomFactor() -
                this.container.offsetHeight
            ) / 2,
        };
      },
      isImageLoaded: function (e) {
        return "IMG" === e.nodeName
          ? e.complete && 0 !== e.naturalHeight
          : Array.from(e.querySelectorAll("img")).every(this.isImageLoaded);
      },
      setupInitialOffset: function () {
        this._initialOffsetSetup ||
          ((this._initialOffsetSetup = !0),
          this.computeInitialOffset(),
          (this.offset.x = this.initialOffset.x),
          (this.offset.y = this.initialOffset.y));
      },
      sanitizeOffset: function (e) {
        var t =
            this.el.offsetWidth * this.getInitialZoomFactor() * this.zoomFactor,
          i =
            this.el.offsetHeight *
            this.getInitialZoomFactor() *
            this.zoomFactor,
          t = t - this.getContainerX() + this.options.horizontalPadding,
          i = i - this.getContainerY() + this.options.verticalPadding,
          o = Math.max(t, 0),
          s = Math.max(i, 0),
          t = Math.min(t, 0) - this.options.horizontalPadding,
          i = Math.min(i, 0) - this.options.verticalPadding;
        return {
          x: Math.min(Math.max(e.x, t), o),
          y: Math.min(Math.max(e.y, i), s),
        };
      },
      scaleTo: function (e, t) {
        this.scale(e / this.zoomFactor, t);
      },
      scale: function (e, t) {
        (e = this.scaleZoomFactor(e)),
          this.addOffset({
            x: (e - 1) * (t.x + this.offset.x),
            y: (e - 1) * (t.y + this.offset.y),
          }),
          s(this.el, this.options.zoomUpdateEventName);
      },
      scaleZoomFactor: function (e) {
        var t = this.zoomFactor;
        return (
          (this.zoomFactor *= e),
          (this.zoomFactor = Math.min(
            this.options.maxZoom,
            Math.max(this.zoomFactor, this.options.minZoom)
          )),
          this.zoomFactor / t
        );
      },
      canDrag: function () {
        return (
          this.options.draggableUnzoomed ||
          ((e = this.zoomFactor), !((t = 1) - 0.01 < e && e < t + 0.01))
        );
        var e, t;
      },
      drag: function (e, t) {
        t &&
          (this.options.lockDragAxis
            ? Math.abs(e.x - t.x) > Math.abs(e.y - t.y)
              ? this.addOffset({ x: -(e.x - t.x), y: 0 })
              : this.addOffset({ y: -(e.y - t.y), x: 0 })
            : this.addOffset({ y: -(e.y - t.y), x: -(e.x - t.x) }),
          s(this.el, this.options.dragUpdateEventName));
      },
      getTouchCenter: function (e) {
        return this.getVectorAvg(e);
      },
      getVectorAvg: function (e) {
        return {
          x:
            e
              .map(function (e) {
                return e.x;
              })
              .reduce(n) / e.length,
          y:
            e
              .map(function (e) {
                return e.y;
              })
              .reduce(n) / e.length,
        };
      },
      addOffset: function (e) {
        this.offset = { x: this.offset.x + e.x, y: this.offset.y + e.y };
      },
      sanitize: function () {
        this.zoomFactor < this.options.zoomOutFactor
          ? this.zoomOutAnimation()
          : this.isInsaneOffset(this.offset) && this.sanitizeOffsetAnimation();
      },
      isInsaneOffset: function (e) {
        var t = this.sanitizeOffset(e);
        return t.x !== e.x || t.y !== e.y;
      },
      sanitizeOffsetAnimation: function () {
        var t = this.sanitizeOffset(this.offset),
          i = this.offset.x,
          o = this.offset.y,
          e = function (e) {
            (this.offset.x = i + e * (t.x - i)),
              (this.offset.y = o + e * (t.y - o)),
              this.update();
          }.bind(this);
        this.animate(this.options.animationDuration, e, this.swing);
      },
      zoomOutAnimation: function () {
        var t, i, e;
        1 !== this.zoomFactor &&
          ((t = this.zoomFactor),
          (i = this.getCurrentZoomCenter()),
          (e = function (e) {
            this.scaleTo(t + e * (1 - t), i);
          }.bind(this)),
          this.animate(this.options.animationDuration, e, this.swing));
      },
      updateAspectRatio: function () {
        this.setContainerY(this.container.parentElement.offsetHeight);
      },
      getInitialZoomFactor: function () {
        var e = this.container.offsetWidth / this.el.offsetWidth,
          t = this.container.offsetHeight / this.el.offsetHeight;
        return Math.min(e, t);
      },
      getAspectRatio: function () {
        return this.el.offsetWidth / this.el.offsetHeight;
      },
      getCurrentZoomCenter: function () {
        var e = this.offset.x - this.initialOffset.x,
          e = -1 * this.offset.x - e / (1 / this.zoomFactor - 1),
          t = this.offset.y - this.initialOffset.y;
        return { x: e, y: -1 * this.offset.y - t / (1 / this.zoomFactor - 1) };
      },
      getTouches: function (e) {
        var t = this.container.getBoundingClientRect(),
          i = document.documentElement.scrollTop || document.body.scrollTop,
          o = document.documentElement.scrollLeft || document.body.scrollLeft,
          s = t.top + i,
          n = t.left + o;
        return Array.prototype.slice.call(e.touches).map(function (e) {
          return { x: e.pageX - n, y: e.pageY - s };
        });
      },
      animate: function (i, o, s, n) {
        var a = new Date().getTime(),
          r = function () {
            var e, t;
            this.inAnimation &&
              ((t = (e = new Date().getTime() - a) / i),
              i <= e
                ? (o(1),
                  n && n(),
                  this.update(),
                  this.stopAnimation(),
                  this.update())
                : (s && (t = s(t)),
                  o(t),
                  this.update(),
                  requestAnimationFrame(r)));
          }.bind(this);
        (this.inAnimation = !0), requestAnimationFrame(r);
      },
      stopAnimation: function () {
        this.inAnimation = !1;
      },
      swing: function (e) {
        return -Math.cos(e * Math.PI) / 2 + 0.5;
      },
      getContainerX: function () {
        return this.container.offsetWidth;
      },
      getContainerY: function () {
        return this.container.offsetHeight;
      },
      setContainerY: function (e) {
        return (this.container.style.height = e + "px");
      },
      setupMarkup: function () {
        var e, t;
        (this.container =
          ((e = '<div class="pinch-zoom-container"></div>'),
          ((t = document.implementation.createHTMLDocument("")).body.innerHTML =
            e),
          Array.from(t.body.children)[0])),
          this.el.parentNode.insertBefore(this.container, this.el),
          this.container.appendChild(this.el),
          (this.container.style.overflow = "hidden"),
          (this.container.style.position = "relative"),
          (this.el.style.webkitTransformOrigin = "0% 0%"),
          (this.el.style.mozTransformOrigin = "0% 0%"),
          (this.el.style.msTransformOrigin = "0% 0%"),
          (this.el.style.oTransformOrigin = "0% 0%"),
          (this.el.style.transformOrigin = "0% 0%"),
          (this.el.style.position = "absolute");
      },
      end: function () {
        (this.hasInteraction = !1), this.sanitize(), this.update();
      },
      bindEvents: function () {
        var t = this;
        i(this.container, this),
          window.addEventListener("resize", this.update.bind(this)),
          Array.from(this.el.querySelectorAll("img")).forEach(function (e) {
            e.addEventListener("load", t.update.bind(t));
          }),
          "IMG" === this.el.nodeName &&
            this.el.addEventListener("load", this.update.bind(this));
      },
      update: function (s) {
        this.updatePlaned ||
          ((this.updatePlaned = !0),
          window.setTimeout(
            function () {
              (this.updatePlaned = !1),
                this.updateAspectRatio(),
                s && "resize" === s.type && this.computeInitialOffset(),
                s && "load" === s.type && this.setupInitialOffset();
              var e = this.getInitialZoomFactor() * this.zoomFactor,
                t = -this.offset.x / e,
                i = -this.offset.y / e,
                o =
                  "scale3d(" +
                  e +
                  ", " +
                  e +
                  ",1) translate3d(" +
                  t +
                  "px," +
                  i +
                  "px,0px)",
                e =
                  "scale(" +
                  e +
                  ", " +
                  e +
                  ") translate(" +
                  t +
                  "px," +
                  i +
                  "px)",
                t = function () {
                  this.clone &&
                    (this.clone.parentNode.removeChild(this.clone),
                    delete this.clone);
                }.bind(this);
              !this.options.use2d || this.hasInteraction || this.inAnimation
                ? ((this.is3d = !0),
                  t(),
                  (this.el.style.webkitTransform = o),
                  (this.el.style.mozTransform = e),
                  (this.el.style.msTransform = e),
                  (this.el.style.oTransform = e),
                  (this.el.style.transform = o))
                : (this.is3d &&
                    ((this.clone = this.el.cloneNode(!0)),
                    (this.clone.style.pointerEvents = "none"),
                    (this.clone.style.display = "none"),
                    this.container.appendChild(this.clone),
                    window.setTimeout(t, 200)),
                  (this.el.style.webkitTransform = e),
                  (this.el.style.mozTransform = e),
                  (this.el.style.msTransform = e),
                  (this.el.style.oTransform = e),
                  (this.el.style.transform = e),
                  (this.is3d = !1));
            }.bind(this),
            0
          ));
      },
      enable: function () {
        this.enabled = !0;
      },
      disable: function () {
        this.enabled = !1;
      },
    }),
      (i = function (e, i) {
        function t(e, t) {
          if (r !== e) {
            if (r && !e)
              switch (r) {
                case "zoom":
                  i.handleZoomEnd(t);
                  break;
                case "drag":
                  i.handleDragEnd(t);
              }
            switch (e) {
              case "zoom":
                i.handleZoomStart(t);
                break;
              case "drag":
                i.handleDragStart(t);
            }
          }
          r = e;
        }
        function o(e) {
          2 === l
            ? t("zoom")
            : 1 === l && i.canDrag()
            ? t("drag", e)
            : t(null, e);
        }
        function s(e) {
          return Array.from(e).map(function (e) {
            return { x: e.pageX, y: e.pageY };
          });
        }
        function n(e, t) {
          var i = e.x - t.x,
            e = e.y - t.y;
          return Math.sqrt(i * i + e * e);
        }
        function a(e) {
          e.stopPropagation(), e.preventDefault();
        }
        var r = null,
          l = 0,
          c = null,
          d = null,
          h = !0;
        e.addEventListener("touchstart", function (e) {
          if (i.enabled) {
            (h = !0), (l = e.touches.length);
            var t = e,
              e = new Date().getTime();
            if (e - (c = 1 < l ? null : c) < 300)
              switch ((a(t), i.handleDoubleTap(t), r)) {
                case "zoom":
                  i.handleZoomEnd(t);
                  break;
                case "drag":
                  i.handleDragEnd(t);
              }
            else i.isDoubleTap = !1;
            1 === l && (c = e);
          }
        }),
          e.addEventListener("touchmove", function (e) {
            if (i.enabled && !i.isDoubleTap) {
              if (h) o(e), r && a(e), (d = s(e.touches));
              else {
                switch (r) {
                  case "zoom":
                    i.handleZoom(
                      e,
                      (function (e, t) {
                        e = n(e[0], e[1]);
                        return n(t[0], t[1]) / e;
                      })(d, s(e.touches))
                    );
                    break;
                  case "drag":
                    i.handleDrag(e);
                }
                r && (a(e), i.update());
              }
              h = !1;
            }
          }),
          e.addEventListener("touchend", function (e) {
            i.enabled && ((l = e.touches.length), o(e));
          });
      });
    var i,
      t = o;
    function o(e, t) {
      (this.el = e),
        (this.zoomFactor = 1),
        (this.lastScale = 1),
        (this.offset = { x: 0, y: 0 }),
        (this.initialOffset = { x: 0, y: 0 }),
        (this.options = Object.assign({}, this.defaults, t)),
        this.setupMarkup(),
        this.bindEvents(),
        this.update(),
        this.isImageLoaded(this.el) &&
          (this.updateAspectRatio(), this.setupInitialOffset()),
        this.enable();
    }
    function n(e, t) {
      return e + t;
    }
    e.default = t;
  }),
  !(function (t, i) {
    "function" == typeof define && define.amd
      ? define(["jquery"], function (e) {
          return i(t, e);
        })
      : "object" == typeof exports
      ? i(t, require("jquery"))
      : i(t, t.jQuery);
  })("undefined" != typeof window ? window : this, function (e, w) {
    "use strict";
    var y = e.document,
      n = "__pz__",
      a = Array.prototype.slice,
      t = /trident\/7./i,
      c = (function () {
        if (t.test(navigator.userAgent)) return !1;
        var e = y.createElement("input");
        return (
          e.setAttribute("oninput", "return"), "function" == typeof e.oninput
        );
      })(),
      r = /([A-Z])/g,
      l = /^http:[\w\.\/]+svg$/,
      e = "(\\-?\\d[\\d\\.e-]*)",
      i = "\\,?\\s*",
      o = new RegExp(
        "^matrix\\(" + e + i + e + i + e + i + e + i + e + i + e + "\\)$"
      );
    function s(e) {
      var t = { range: !0, animate: !0 };
      return "boolean" == typeof e ? (t.animate = e) : w.extend(t, e), t;
    }
    function h(e, t, i, o, s, n, a, r, l) {
      "array" === w.type(e)
        ? (this.elements = [+e[0], +e[2], +e[4], +e[1], +e[3], +e[5], 0, 0, 1])
        : (this.elements = [e, t, i, o, s, n, a || 0, r || 0, l || 1]);
    }
    function u(e, t, i) {
      this.elements = [e, t, i];
    }
    function d(e, i) {
      if (!(this instanceof d)) return new d(e, i);
      1 !== e.nodeType && w.error("Panzoom called on non-Element node"),
        w.contains(y, e) ||
          w.error("Panzoom element must be attached to the document");
      var t = w.data(e, n);
      if (t) return t;
      (this.options = i = w.extend({}, d.defaults, i)), (this.elem = e);
      var t = (this.$elem = w(e)),
        o =
          ((this.$set = i.$set && i.$set.length ? i.$set : t),
          (this.$doc = w(e.ownerDocument || y)),
          (this.$parent = t.parent()),
          (this.parent = this.$parent[0]),
          (this.isSVG =
            l.test(e.namespaceURI) && "svg" !== e.nodeName.toLowerCase()),
          (this.panning = !1),
          this._buildTransform(),
          (this._transform = w.cssProps.transform
            ? w.cssProps.transform.replace(r, "-$1").toLowerCase()
            : "transform"),
          this._buildTransition(),
          this.resetDimensions(),
          w()),
        s = this;
      w.each(["$zoomIn", "$zoomOut", "$zoomRange", "$reset"], function (e, t) {
        s[t] = i[t] || o;
      }),
        this.enable(),
        (this.scale = this.getMatrix()[0]),
        this._checkPanWhenZoomed(),
        w.data(e, n, this);
    }
    return (
      (u.prototype.e = (h.prototype = {
        x: function (e) {
          var t = this.elements,
            i = e.elements;
          return e instanceof u && 3 === i.length
            ? new u(
                t[0] * i[0] + t[1] * i[1] + t[2] * i[2],
                t[3] * i[0] + t[4] * i[1] + t[5] * i[2],
                t[6] * i[0] + t[7] * i[1] + t[8] * i[2]
              )
            : i.length === t.length &&
                new h(
                  t[0] * i[0] + t[1] * i[3] + t[2] * i[6],
                  t[0] * i[1] + t[1] * i[4] + t[2] * i[7],
                  t[0] * i[2] + t[1] * i[5] + t[2] * i[8],
                  t[3] * i[0] + t[4] * i[3] + t[5] * i[6],
                  t[3] * i[1] + t[4] * i[4] + t[5] * i[7],
                  t[3] * i[2] + t[4] * i[5] + t[5] * i[8],
                  t[6] * i[0] + t[7] * i[3] + t[8] * i[6],
                  t[6] * i[1] + t[7] * i[4] + t[8] * i[7],
                  t[6] * i[2] + t[7] * i[5] + t[8] * i[8]
                );
        },
        inverse: function () {
          var e = 1 / this.determinant(),
            t = this.elements;
          return new h(
            e * (t[8] * t[4] - t[7] * t[5]),
            e * -(t[8] * t[1] - t[7] * t[2]),
            e * (t[5] * t[1] - t[4] * t[2]),
            e * -(t[8] * t[3] - t[6] * t[5]),
            e * (t[8] * t[0] - t[6] * t[2]),
            e * -(t[5] * t[0] - t[3] * t[2]),
            e * (t[7] * t[3] - t[6] * t[4]),
            e * -(t[7] * t[0] - t[6] * t[1]),
            e * (t[4] * t[0] - t[3] * t[1])
          );
        },
        determinant: function () {
          var e = this.elements;
          return (
            e[0] * (e[8] * e[4] - e[7] * e[5]) -
            e[3] * (e[8] * e[1] - e[7] * e[2]) +
            e[6] * (e[5] * e[1] - e[4] * e[2])
          );
        },
      }).e =
        function (e) {
          return this.elements[e];
        }),
      (d.rmatrix = o),
      (d.defaults = {
        eventNamespace: ".panzoom",
        transition: !0,
        cursor: "",
        disablePan: !1,
        disableZoom: !1,
        disableXAxis: !1,
        disableYAxis: !1,
        which: 1,
        increment: 0.3,
        linearZoom: !1,
        panOnlyWhenZoomed: !1,
        minScale: 0.3,
        maxScale: 6,
        rangeStep: 0.05,
        duration: 200,
        easing: "ease-in-out",
        contain: !1,
      }),
      (d.prototype = {
        constructor: d,
        instance: function () {
          return this;
        },
        enable: function () {
          this._initStyle(), this._bind(), (this.disabled = !1);
        },
        disable: function () {
          (this.disabled = !0), this._resetStyle(), this._unbind();
        },
        isDisabled: function () {
          return this.disabled;
        },
        destroy: function () {
          this.disable(), w.removeData(this.elem, n);
        },
        resetDimensions: function () {
          this.container = this.parent.getBoundingClientRect();
          var e = this.elem,
            t = e.getBoundingClientRect(),
            i = Math.abs(this.scale);
          this.dimensions = {
            width: t.width,
            height: t.height,
            left: w.css(e, "left", !0) || 0,
            top: w.css(e, "top", !0) || 0,
            border: {
              top: w.css(e, "borderTopWidth", !0) * i || 0,
              bottom: w.css(e, "borderBottomWidth", !0) * i || 0,
              left: w.css(e, "borderLeftWidth", !0) * i || 0,
              right: w.css(e, "borderRightWidth", !0) * i || 0,
            },
            margin: {
              top: w.css(e, "marginTop", !0) * i || 0,
              left: w.css(e, "marginLeft", !0) * i || 0,
            },
          };
        },
        reset: function (e) {
          e = s(e);
          var t = this.setMatrix(this._origTransform, e);
          e.silent || this._trigger("reset", t);
        },
        resetZoom: function (e) {
          e = s(e);
          var t = this.getMatrix(this._origTransform);
          (e.dValue = t[3]), this.zoom(t[0], e);
        },
        resetPan: function (e) {
          var t = this.getMatrix(this._origTransform);
          this.pan(t[4], t[5], s(e));
        },
        setTransform: function (e) {
          for (var t = this.$set, i = t.length; i--; )
            w.style(t[i], "transform", e),
              this.isSVG && t[i].setAttribute("transform", e);
        },
        getTransform: function (e) {
          var t = this.$set[0];
          return (
            e
              ? this.setTransform(e)
              : ((e = w.style(t, "transform")),
                !this.isSVG ||
                  (e && "none" !== e) ||
                  (e = w.attr(t, "transform") || "none")),
            "none" === e ||
              o.test(e) ||
              this.setTransform((e = w.css(t, "transform"))),
            e || "none"
          );
        },
        getMatrix: function (e) {
          e = o.exec(e || this.getTransform());
          return e && e.shift(), e || [1, 0, 0, 1, 0, 0];
        },
        setMatrix: function (e, t) {
          var i, o, s, n, a, r, l, c, d, h, u;
          if (!this.disabled)
            return (
              (t = t || {}),
              (i = +(e = "string" == typeof e ? this.getMatrix(e) : e)[0]),
              (o = (void 0 !== t.contain ? t : this.options).contain),
              o &&
                ((s = t.dims) ||
                  (this.resetDimensions(), (s = this.dimensions)),
                (r = this.container),
                (d = s.width),
                (u = s.height),
                (l = (h = r.width) / d),
                (c = (r = r.height) / u),
                "center" !== this.$parent.css("textAlign") ||
                "inline" !== w.css(this.elem, "display")
                  ? ((n =
                      (a = (d - this.elem.offsetWidth) / 2) - s.border.left),
                    (a = d - h - a + s.border.right))
                  : (n = a = (d - h) / 2),
                (d = (u - r) / 2 + s.border.top),
                (h = (u - r) / 2 - s.border.top - s.border.bottom),
                (e[4] =
                  "invert" === o || ("automatic" === o && l < 1.01)
                    ? Math.max(Math.min(e[4], n - s.border.left), -a)
                    : Math.min(Math.max(e[4], n), -a)),
                (e[5] =
                  "invert" === o || ("automatic" === o && c < 1.01)
                    ? Math.max(Math.min(e[5], d - s.border.top), -h)
                    : Math.min(Math.max(e[5], d), -h))),
              "skip" !== t.animate && this.transition(!t.animate),
              t.range && this.$zoomRange.val(i),
              (this.options.disableXAxis || this.options.disableYAxis) &&
                ((u = this.getMatrix()),
                this.options.disableXAxis && (e[4] = u[4]),
                this.options.disableYAxis && (e[5] = u[5])),
              this.setTransform("matrix(" + e.join(",") + ")"),
              (this.scale = i),
              this._checkPanWhenZoomed(i),
              t.silent || this._trigger("change", e),
              e
            );
        },
        isPanning: function () {
          return this.panning;
        },
        transition: function (e) {
          if (this._transition)
            for (
              var t = e || !this.options.transition ? "none" : this._transition,
                i = this.$set,
                o = i.length;
              o--;

            )
              w.style(i[o], "transition") !== t &&
                w.style(i[o], "transition", t);
        },
        pan: function (e, t, i) {
          var o;
          this.options.disablePan ||
            ((o = (o = (i = i || {}).matrix) || this.getMatrix()),
            i.relative && ((e += +o[4]), (t += +o[5])),
            (o[4] = e),
            (o[5] = t),
            this.setMatrix(o, i),
            i.silent || this._trigger("pan", o[4], o[5]));
        },
        zoom: function (e, t) {
          "object" == typeof e ? ((t = e), (e = null)) : (t = t || {});
          var i,
            o,
            s,
            n,
            a,
            r,
            l,
            c,
            d,
            t = w.extend({}, this.options, t);
          t.disableZoom ||
            ((i = !1),
            (c = +(o = t.matrix || this.getMatrix())[0]),
            "number" != typeof e &&
              ((e = t.linearZoom
                ? c + t.increment * (e ? -1 : 1)
                : e
                ? c / (1 + t.increment)
                : c * (1 + t.increment)),
              (i = !0)),
            (e = Math.max(Math.min(e, t.maxScale), t.minScale)),
            (n = t.focal) &&
              !t.disablePan &&
              (this.resetDimensions(),
              (d = t.dims = this.dimensions),
              (s = n.clientX),
              (n = n.clientY),
              this.isSVG || ((s -= d.width / c / 2), (n -= d.height / c / 2)),
              (d = new u(s, n, 1)),
              (c = new h(o)),
              (a = new h(
                1,
                0,
                (a = this.parentOffset || this.$parent.offset()).left -
                  this.$doc.scrollLeft(),
                0,
                1,
                a.top - this.$doc.scrollTop()
              )),
              (r = c.inverse().x(a.inverse().x(d))),
              (l = e / o[0]),
              (c = c.x(new h([l, 0, 0, l, 0, 0]))),
              (d = a.x(c.x(r))),
              (o[4] = +o[4] + (s - d.e(0))),
              (o[5] = +o[5] + (n - d.e(1)))),
            (o[0] = e),
            (o[3] = "number" == typeof t.dValue ? t.dValue : e),
            this.setMatrix(o, {
              animate: void 0 !== t.animate ? t.animate : i,
              range: !t.noSetRange,
            }),
            t.silent || this._trigger("zoom", o[0], t));
        },
        option: function (e, t) {
          var i;
          if (!e) return w.extend({}, this.options);
          if ("string" == typeof e) {
            if (1 === arguments.length)
              return void 0 !== this.options[e] ? this.options[e] : null;
            (i = {})[e] = t;
          } else i = e;
          this._setOptions(i);
        },
        _setOptions: function (e) {
          w.each(
            e,
            w.proxy(function (e, t) {
              switch (e) {
                case "disablePan":
                  this._resetStyle();
                case "$zoomIn":
                case "$zoomOut":
                case "$zoomRange":
                case "$reset":
                case "disableZoom":
                case "onStart":
                case "onChange":
                case "onZoom":
                case "onPan":
                case "onEnd":
                case "onReset":
                case "eventNamespace":
                  this._unbind();
              }
              switch (((this.options[e] = t), e)) {
                case "disablePan":
                  this._initStyle();
                case "$zoomIn":
                case "$zoomOut":
                case "$zoomRange":
                case "$reset":
                  this[e] = t;
                case "disableZoom":
                case "onStart":
                case "onChange":
                case "onZoom":
                case "onPan":
                case "onEnd":
                case "onReset":
                case "eventNamespace":
                  this._bind();
                  break;
                case "cursor":
                  w.style(this.elem, "cursor", t);
                  break;
                case "minScale":
                  this.$zoomRange.attr("min", t);
                  break;
                case "maxScale":
                  this.$zoomRange.attr("max", t);
                  break;
                case "rangeStep":
                  this.$zoomRange.attr("step", t);
                  break;
                case "startTransform":
                  this._buildTransform();
                  break;
                case "duration":
                case "easing":
                  this._buildTransition();
                case "transition":
                  this.transition();
                  break;
                case "panOnlyWhenZoomed":
                  this._checkPanWhenZoomed();
                  break;
                case "$set":
                  t instanceof w &&
                    t.length &&
                    ((this.$set = t),
                    this._initStyle(),
                    this._buildTransform());
              }
            }, this)
          );
        },
        _checkPanWhenZoomed: function (e) {
          var t = this.options;
          t.panOnlyWhenZoomed &&
            ((e = (e = e || this.getMatrix()[0]) <= t.minScale),
            t.disablePan !== e && this.option("disablePan", e));
        },
        _initStyle: function () {
          var e = { "transform-origin": this.isSVG ? "0 0" : "50% 50%" },
            t =
              (this.options.disablePan || (e.cursor = this.options.cursor),
              this.$set.css(e),
              this.$parent);
          t.length &&
            !w.nodeName(this.parent, "body") &&
            ((e = { overflow: "hidden" }),
            "static" === t.css("position") && (e.position = "relative"),
            t.css(e));
        },
        _resetStyle: function () {
          this.$elem.css({ cursor: "", transition: "" }),
            this.$parent.css({ overflow: "", position: "" });
        },
        _bind: function () {
          var i = this,
            o = this.options,
            t = o.eventNamespace,
            e = "mousedown" + t + " pointerdown" + t + " MSPointerDown" + t,
            s = "touchstart" + t + " " + e,
            n =
              "touchend" +
              t +
              " click" +
              t +
              " pointerup" +
              t +
              " MSPointerUp" +
              t,
            a = {},
            r = this.$reset,
            l = this.$zoomRange;
          w.each(
            ["Start", "Change", "Zoom", "Pan", "End", "Reset"],
            function () {
              var e = o["on" + this];
              w.isFunction(e) && (a["panzoom" + this.toLowerCase() + t] = e);
            }
          ),
            (o.disablePan && o.disableZoom) ||
              ((a[s] = function (e) {
                var t;
                ("touchstart" === e.type
                  ? !(t = e.touches || e.originalEvent.touches) ||
                    ((1 !== t.length || o.disablePan) && 2 !== t.length)
                  : o.disablePan ||
                    (e.which || e.originalEvent.which) !== o.which) ||
                  (e.preventDefault(), e.stopPropagation(), i._startMove(e, t));
              }),
              3 === o.which && (a.contextmenu = !1)),
            this.$elem.on(a),
            r.length &&
              r.on(n, function (e) {
                e.preventDefault(), i.reset();
              }),
            l.length &&
              l
                .attr({
                  step:
                    (o.rangeStep === d.defaults.rangeStep && l.attr("step")) ||
                    o.rangeStep,
                  min: o.minScale,
                  max: o.maxScale,
                })
                .prop({ value: this.getMatrix()[0] }),
            o.disableZoom ||
              ((s = this.$zoomIn),
              (r = this.$zoomOut),
              s.length &&
                r.length &&
                (s.on(n, function (e) {
                  e.preventDefault(), i.zoom();
                }),
                r.on(n, function (e) {
                  e.preventDefault(), i.zoom(!0);
                })),
              l.length &&
                (((a = {})[e] = function () {
                  i.transition(!0);
                }),
                (a[(c ? "input" : "change") + t] = function () {
                  i.zoom(+this.value, { noSetRange: !0 });
                }),
                l.on(a)));
        },
        _unbind: function () {
          this.$elem
            .add(this.$zoomIn)
            .add(this.$zoomOut)
            .add(this.$reset)
            .off(this.options.eventNamespace);
        },
        _buildTransform: function () {
          return (this._origTransform = this.getTransform(
            this.options.startTransform
          ));
        },
        _buildTransition: function () {
          var e;
          this._transform &&
            ((e = this.options),
            (this._transition =
              this._transform + " " + e.duration + "ms " + e.easing));
        },
        _getDistance: function (e) {
          var t = e[0],
            e = e[1];
          return Math.sqrt(
            Math.pow(Math.abs(e.clientX - t.clientX), 2) +
              Math.pow(Math.abs(e.clientY - t.clientY), 2)
          );
        },
        _getMiddle: function (e) {
          var t = e[0],
            e = e[1];
          return {
            clientX: (e.clientX - t.clientX) / 2 + t.clientX,
            clientY: (e.clientY - t.clientY) / 2 + t.clientY,
          };
        },
        _trigger: function (e) {
          this.$elem.triggerHandler(
            (e = "string" == typeof e ? "panzoom" + e : e),
            [this].concat(a.call(arguments, 1))
          );
        },
        _startMove: function (e, o) {
          var t, s, n, a, r, l, i, c, d, h, u, p, m, f, g, v, b;
          this.panning ||
            ((d = (c = this).options),
            (h = d.eventNamespace),
            (u = this.getMatrix()),
            (p = u.slice(0)),
            (m = +p[4]),
            (f = +p[5]),
            (g = { matrix: u, animate: "skip" }),
            (v =
              "pointerdown" === (v = e.type)
                ? ((t = "pointermove"), "pointerup")
                : "touchstart" === v
                ? ((t = "touchmove"), "touchend")
                : "MSPointerDown" === v
                ? ((t = "MSPointerMove"), "MSPointerUp")
                : ((t = "mousemove"), "mouseup")),
            (t += h),
            (v += h),
            this.transition(!0),
            (this.panning = !0),
            this._trigger("start", e, o),
            (b = function (e, t) {
              if (t) {
                if (2 === t.length)
                  return null != s
                    ? void 0
                    : ((s = c._getDistance(t)),
                      (n = +u[0]),
                      void (a = c._getMiddle(t)));
                if (null != r) return;
                (i = t[0]) && ((r = i.pageX), (l = i.pageY));
              }
              null == r && ((r = e.pageX), (l = e.pageY));
            })(e, o),
            w(y)
              .off(h)
              .on(t, function (e) {
                var t, i;
                if (
                  (e.preventDefault(),
                  (o = e.touches || e.originalEvent.touches),
                  b(e, o),
                  o)
                ) {
                  if (2 === o.length)
                    return (
                      (t = c._getMiddle(o)),
                      (i = c._getDistance(o) - s),
                      c.zoom(i * (d.increment / 100) + n, {
                        focal: t,
                        matrix: u,
                        animate: "skip",
                      }),
                      c.pan(
                        +u[4] + t.clientX - a.clientX,
                        +u[5] + t.clientY - a.clientY,
                        g
                      ),
                      void (a = t)
                    );
                  i = o[0] || { pageX: 0, pageY: 0 };
                }
                c.pan(m + (i = i || e).pageX - r, f + i.pageY - l, g);
              })
              .on(v, function (e) {
                e.preventDefault(),
                  w(this).off(h),
                  (c.panning = !1),
                  (e.type = "panzoomend"),
                  c._trigger(
                    e,
                    u,
                    !(function (e, t) {
                      for (var i = e.length; --i; )
                        if (Math.round(+e[i]) !== Math.round(+t[i])) return;
                      return 1;
                    })(u, p)
                  );
              }));
        },
      }),
      (w.Panzoom = d),
      (w.fn.panzoom = function (e) {
        var t, i, o, s;
        return "string" == typeof e
          ? ((s = []),
            (i = a.call(arguments, 1)),
            this.each(function () {
              (t = w.data(this, n))
                ? "_" !== e.charAt(0) &&
                  "function" == typeof (o = t[e]) &&
                  void 0 !== (o = o.apply(t, i)) &&
                  s.push(o)
                : s.push(void 0);
            }),
            s.length ? (1 === s.length ? s[0] : s) : this)
          : this.each(function () {
              new d(this, e);
            });
      }),
      d
    );
  });
var defaultOptions = {
  selector: "[data-background]",
  loadedClassName: "load-done",
};
function BackgroundLazyLoader() {
  var e =
      0 < arguments.length && void 0 !== arguments[0]
        ? arguments[0]
        : defaultOptions,
    t = e.selector,
    i = e.loadedClassName,
    o = [].slice.apply(document.querySelectorAll(t)).map(function (e) {
      return new BackgroundNode({ node: e, loadedClassName: i });
    }),
    s = new IntersectionObserver(function (e, i) {
      e.forEach(function (e) {
        var t = e.target;
        !e.isIntersecting ||
          ((e = o.find(function (e) {
            return e.node.isSameNode(t);
          })) &&
            e.load(function () {
              i.unobserve(t),
                (o = o.filter(function (e) {
                  return !e.node.isSameNode(t);
                })).length || i.disconnect();
            }));
      });
    });
  o.forEach(function (e) {
    return s.observe(e.node);
  });
}
BackgroundLazyLoader(),
  !(function (e) {
    "function" == typeof define && define.amd
      ? define(["jquery"], e)
      : "object" == typeof exports
      ? (module.exports = e(require("jquery")))
      : e(jQuery);
  })(function (e) {
    "use strict";
    var k = !1,
      T = !1,
      S = 2e3,
      E = 0,
      z = e,
      M = document,
      P = window,
      L = z(P),
      D = [];
    function O() {
      if (s) return s;
      var e = M.createElement("DIV"),
        n = e.style,
        t = navigator.userAgent,
        i = navigator.platform,
        a = {};
      return (
        (a.haspointerlock =
          "pointerLockElement" in M ||
          "webkitPointerLockElement" in M ||
          "mozPointerLockElement" in M),
        (a.isopera = "opera" in P),
        (a.isopera12 = a.isopera && "getUserMedia" in navigator),
        (a.isoperamini =
          "[object OperaMini]" === Object.prototype.toString.call(P.operamini)),
        (a.isie = "all" in M && "attachEvent" in e && !a.isopera),
        (a.isieold = a.isie && !("msInterpolationMode" in n)),
        (a.isie7 =
          a.isie &&
          !a.isieold &&
          (!("documentMode" in M) || 7 === M.documentMode)),
        (a.isie8 = a.isie && "documentMode" in M && 8 === M.documentMode),
        (a.isie9 = a.isie && "performance" in P && 9 === M.documentMode),
        (a.isie10 = a.isie && "performance" in P && 10 === M.documentMode),
        (a.isie11 = "msRequestFullscreen" in e && 11 <= M.documentMode),
        (a.ismsedge = "msCredentials" in P),
        (a.ismozilla = "MozAppearance" in n),
        (a.iswebkit = !a.ismsedge && "WebkitAppearance" in n),
        (a.ischrome = a.iswebkit && "chrome" in P),
        (a.ischrome38 = a.ischrome && "touchAction" in n),
        (a.ischrome22 = !a.ischrome38 && a.ischrome && a.haspointerlock),
        (a.ischrome26 = !a.ischrome38 && a.ischrome && "transition" in n),
        (a.cantouch =
          "ontouchstart" in M.documentElement || "ontouchstart" in P),
        (a.hasw3ctouch =
          !!P.PointerEvent &&
          (0 < navigator.maxTouchPoints || 0 < navigator.msMaxTouchPoints)),
        (a.hasmstouch = !a.hasw3ctouch && (P.MSPointerEvent || !1)),
        (a.ismac = /^mac$/i.test(i)),
        (a.isios = a.cantouch && /iphone|ipad|ipod/i.test(i)),
        (a.isios4 = a.isios && !("seal" in Object)),
        (a.isios7 = a.isios && "webkitHidden" in M),
        (a.isios8 = a.isios && "hidden" in M),
        (a.isios10 = a.isios && P.Proxy),
        (a.isandroid = /android/i.test(t)),
        (a.haseventlistener = "addEventListener" in e),
        (a.trstyle = !1),
        (a.hastransform = !1),
        (a.hastranslate3d = !1),
        (a.transitionstyle = !1),
        (a.hastransition = !1),
        (a.transitionend = !1),
        (a.trstyle = "transform"),
        (a.hastransform =
          "transform" in n ||
          (function () {
            for (
              var e = [
                  "msTransform",
                  "webkitTransform",
                  "MozTransform",
                  "OTransform",
                ],
                t = 0,
                i = e.length;
              t < i;
              t++
            )
              if (void 0 !== n[e[t]]) {
                a.trstyle = e[t];
                break;
              }
            a.hastransform = !!a.trstyle;
          })()),
        a.hastransform &&
          ((n[a.trstyle] = "translate3d(1px,2px,3px)"),
          (a.hastranslate3d = /translate3d/.test(n[a.trstyle]))),
        (a.transitionstyle = "transition"),
        (a.prefixstyle = ""),
        (a.transitionend = "transitionend"),
        (a.hastransition =
          "transition" in n ||
          (function () {
            a.transitionend = !1;
            for (
              var e = [
                  "webkitTransition",
                  "msTransition",
                  "MozTransition",
                  "OTransition",
                  "OTransition",
                  "KhtmlTransition",
                ],
                t = ["-webkit-", "-ms-", "-moz-", "-o-", "-o", "-khtml-"],
                i = [
                  "webkitTransitionEnd",
                  "msTransitionEnd",
                  "transitionend",
                  "otransitionend",
                  "oTransitionEnd",
                  "KhtmlTransitionEnd",
                ],
                o = 0,
                s = e.length;
              o < s;
              o++
            )
              if (e[o] in n) {
                (a.transitionstyle = e[o]),
                  (a.prefixstyle = t[o]),
                  (a.transitionend = i[o]);
                break;
              }
            a.ischrome26 && (a.prefixstyle = t[1]),
              (a.hastransition = a.transitionstyle);
          })()),
        (a.cursorgrabvalue = (function () {
          for (
            var e = ["grab", "-webkit-grab", "-moz-grab"],
              t = 0,
              i = (e = (a.ischrome && !a.ischrome38) || a.isie ? [] : e).length;
            t < i;
            t++
          ) {
            var o = e[t];
            if (((n.cursor = o), n.cursor == o)) return o;
          }
          return "url(https://cdnjs.cloudflare.com/ajax/libs/slider-pro/1.3.0/css/images/openhand.cur),n-resize";
        })()),
        (a.hasmousecapture = "setCapture" in e),
        (a.hasMutationObserver = !1 !== F),
        (e = null),
        (s = a)
      );
    }
    function a(e, t) {
      var i,
        g = this,
        v =
          ((this.version = "3.7.6"),
          (this.name = "nicescroll"),
          (this.me = t),
          z("body")),
        b = (this.opt = { doc: v, win: !1 });
      if ((z.extend(b, j), (b.snapbackspeed = 80), e))
        for (var o in b) void 0 !== e[o] && (b[o] = e[o]);
      if (
        (b.disablemutationobserver && (F = !1),
        (this.doc = b.doc),
        (this.iddoc = (this.doc && this.doc[0] && this.doc[0].id) || ""),
        (this.ispage = /^BODY|HTML/.test((b.win || this.doc)[0].nodeName)),
        (this.haswrapper = !1 !== b.win),
        (this.win = b.win || (this.ispage ? L : this.doc)),
        (this.docscroll = this.ispage && !this.haswrapper ? L : this.win),
        (this.body = v),
        (this.viewport = !1),
        (this.isfixed = !1),
        (this.iframe = !1),
        (this.isiframe =
          "IFRAME" == this.doc[0].nodeName && "IFRAME" == this.win[0].nodeName),
        (this.istextarea = "TEXTAREA" == this.win[0].nodeName),
        (this.forcescreen = !1),
        (this.canshowonmouseevent = "scroll" != b.autohidemode),
        (this.onmousedown = !1),
        (this.onmouseup = !1),
        (this.onmousemove = !1),
        (this.onmousewheel = !1),
        (this.onkeypress = !1),
        (this.ongesturezoom = !1),
        (this.onclick = !1),
        (this.onscrollstart = !1),
        (this.onscrollend = !1),
        (this.onscrollcancel = !1),
        (this.onzoomin = !1),
        (this.onzoomout = !1),
        (this.view = !1),
        (this.page = !1),
        (this.scroll = { x: 0, y: 0 }),
        (this.scrollratio = { x: 0, y: 0 }),
        (this.cursorheight = 20),
        (this.scrollvaluemax = 0),
        "auto" == b.rtlmode
          ? "horizontal-tb" ==
              (i =
                (t = this.win[0] == P ? this.body : this.win).css(
                  "writing-mode"
                ) ||
                t.css("-webkit-writing-mode") ||
                t.css("-ms-writing-mode") ||
                t.css("-moz-writing-mode")) ||
            "lr-tb" == i ||
            "" === i
            ? ((this.isrtlmode = "rtl" == t.css("direction")),
              (this.isvertical = !1))
            : ((this.isrtlmode =
                "vertical-rl" == i ||
                "tb" == i ||
                "tb-rl" == i ||
                "rl-tb" == i),
              (this.isvertical =
                "vertical-rl" == i || "tb" == i || "tb-rl" == i))
          : ((this.isrtlmode = !0 === b.rtlmode), (this.isvertical = !1)),
        (this.scrollrunning = !1),
        (this.scrollmom = !1),
        (this.observer = !1),
        (this.observerremover = !1),
        (this.observerbody = !1) !== b.scrollbarid)
      )
        this.id = b.scrollbarid;
      else for (; (this.id = "ascrail" + S++), M.getElementById(this.id); );
      function l(e, t, i, o, s, n, a) {
        (this.st = e),
          (this.ed = t),
          (this.spd = i),
          (this.p1 = o || 0),
          (this.p2 = s || 1),
          (this.p3 = n || 0),
          (this.p4 = a || 1),
          (this.ts = N()),
          (this.df = t - e);
      }
      (this.rail = !1),
        (this.cursor = !1),
        (this.cursorfreezed = !1),
        (this.selectiondrag = !1),
        (this.zoom = !1),
        (this.zoomactive = !1),
        (this.hasfocus = !1),
        (this.hasmousefocus = !1),
        (this.railslocked = !1),
        (this.locked = !1),
        (this.hidden = !1),
        (this.cursoractive = !0),
        (this.wheelprevented = !1),
        (this.overflowx = b.overflowx),
        (this.overflowy = b.overflowy),
        (this.nativescrollingarea = !1),
        (this.checkarea = 0),
        (this.events = []),
        (this.saved = {}),
        (this.delaylist = {}),
        (this.synclist = {}),
        (this.lastdeltax = 0),
        (this.lastdeltay = 0),
        (this.detected = O());
      var s,
        w = z.extend({}, this.detected);
      function n() {
        var e = g.doc.css(w.trstyle);
        return (
          !(!e || "matrix" != e.substr(0, 6)) &&
          e
            .replace(/^.*\((.*)\)$/g, "$1")
            .replace(/px/g, "")
            .split(/, +/)
        );
      }
      (this.canhwscroll = w.hastransform && b.hwacceleration),
        (this.ishwscroll = this.canhwscroll && g.haswrapper),
        this.isrtlmode
          ? this.isvertical
            ? (this.hasreversehr = !(w.iswebkit || w.isie || w.isie11))
            : (this.hasreversehr = !(
                w.iswebkit ||
                (w.isie && !w.isie10 && !w.isie11)
              ))
          : (this.hasreversehr = !1),
        (this.istouchcapable = !1),
        ((!w.cantouch && (w.hasw3ctouch || w.hasmstouch)) ||
          (w.cantouch &&
            !w.isios &&
            !w.isandroid &&
            (w.iswebkit || w.ismozilla))) &&
          (this.istouchcapable = !0),
        b.enablemouselockapi ||
          ((w.hasmousecapture = !1), (w.haspointerlock = !1)),
        (this.debounced = function (e, t, i) {
          g &&
            (!g.delaylist[e] &&
              1 &&
              ((g.delaylist[e] = {
                h: A(function () {
                  g.delaylist[e].fn.call(g), (g.delaylist[e] = !1);
                }, i),
              }),
              t.call(g)),
            (g.delaylist[e].fn = t));
        }),
        (this.synched = function (e, t) {
          g.synclist[e]
            ? (g.synclist[e] = t)
            : ((g.synclist[e] = t),
              A(function () {
                g &&
                  (g.synclist[e] && g.synclist[e].call(g),
                  (g.synclist[e] = null));
              }));
        }),
        (this.unsynched = function (e) {
          g.synclist[e] && (g.synclist[e] = !1);
        }),
        (this.css = function (e, t) {
          for (var i in t) g.saved.css.push([e, i, e.css(i)]), e.css(i, t[i]);
        }),
        (this.scrollTop = function (e) {
          return void 0 === e ? g.getScrollTop() : g.setScrollTop(e);
        }),
        (this.scrollLeft = function (e) {
          return void 0 === e ? g.getScrollLeft() : g.setScrollLeft(e);
        }),
        (l.prototype = {
          B2: function (e) {
            return 3 * (1 - e) * (1 - e) * e;
          },
          B3: function (e) {
            return 3 * (1 - e) * e * e;
          },
          B4: function (e) {
            return e * e * e;
          },
          getPos: function () {
            return (N() - this.ts) / this.spd;
          },
          getNow: function () {
            var e = (N() - this.ts) / this.spd,
              t = this.B2(e) + this.B3(e) + this.B4(e);
            return 1 <= e ? this.ed : (this.st + this.df * t) | 0;
          },
          update: function (e, t) {
            return (
              (this.st = this.getNow()),
              (this.ed = e),
              (this.spd = t),
              (this.ts = N()),
              (this.df = this.ed - this.st),
              this
            );
          },
        }),
        this.ishwscroll
          ? ((this.doc.translate = { x: 0, y: 0, tx: "0px", ty: "0px" }),
            w.hastranslate3d &&
              w.isios &&
              this.doc.css("-webkit-backface-visibility", "hidden"),
            (this.getScrollTop = function (e) {
              if (!e) {
                e = n();
                if (e) return 16 == e.length ? -e[13] : -e[5];
                if (g.timerscroll && g.timerscroll.bz)
                  return g.timerscroll.bz.getNow();
              }
              return g.doc.translate.y;
            }),
            (this.getScrollLeft = function (e) {
              if (!e) {
                e = n();
                if (e) return 16 == e.length ? -e[12] : -e[4];
                if (g.timerscroll && g.timerscroll.bh)
                  return g.timerscroll.bh.getNow();
              }
              return g.doc.translate.x;
            }),
            (this.notifyScrollEvent = function (e) {
              var t = M.createEvent("UIEvents");
              t.initUIEvent("scroll", !1, !1, P, 1),
                (t.niceevent = !0),
                e.dispatchEvent(t);
            }),
            (s = this.isrtlmode ? 1 : -1),
            w.hastranslate3d && b.enabletranslate3d
              ? ((this.setScrollTop = function (e, t) {
                  (g.doc.translate.y = e),
                    (g.doc.translate.ty = -1 * e + "px"),
                    g.doc.css(
                      w.trstyle,
                      "translate3d(" +
                        g.doc.translate.tx +
                        "," +
                        g.doc.translate.ty +
                        ",0)"
                    ),
                    t || g.notifyScrollEvent(g.win[0]);
                }),
                (this.setScrollLeft = function (e, t) {
                  (g.doc.translate.x = e),
                    (g.doc.translate.tx = e * s + "px"),
                    g.doc.css(
                      w.trstyle,
                      "translate3d(" +
                        g.doc.translate.tx +
                        "," +
                        g.doc.translate.ty +
                        ",0)"
                    ),
                    t || g.notifyScrollEvent(g.win[0]);
                }))
              : ((this.setScrollTop = function (e, t) {
                  (g.doc.translate.y = e),
                    (g.doc.translate.ty = -1 * e + "px"),
                    g.doc.css(
                      w.trstyle,
                      "translate(" +
                        g.doc.translate.tx +
                        "," +
                        g.doc.translate.ty +
                        ")"
                    ),
                    t || g.notifyScrollEvent(g.win[0]);
                }),
                (this.setScrollLeft = function (e, t) {
                  (g.doc.translate.x = e),
                    (g.doc.translate.tx = e * s + "px"),
                    g.doc.css(
                      w.trstyle,
                      "translate(" +
                        g.doc.translate.tx +
                        "," +
                        g.doc.translate.ty +
                        ")"
                    ),
                    t || g.notifyScrollEvent(g.win[0]);
                })))
          : ((this.getScrollTop = function () {
              return g.docscroll.scrollTop();
            }),
            (this.setScrollTop = function (e) {
              g.docscroll.scrollTop(e);
            }),
            (this.getScrollLeft = function () {
              var e = g.hasreversehr
                ? g.detected.ismozilla
                  ? g.page.maxw - Math.abs(g.docscroll.scrollLeft())
                  : g.page.maxw - g.docscroll.scrollLeft()
                : g.docscroll.scrollLeft();
              return e;
            }),
            (this.setScrollLeft = function (e) {
              return setTimeout(function () {
                if (g)
                  return (
                    g.hasreversehr &&
                      (e = g.detected.ismozilla
                        ? -(g.page.maxw - e)
                        : g.page.maxw - e),
                    g.docscroll.scrollLeft(e)
                  );
              }, 1);
            })),
        (this.getTarget = function (e) {
          return (e && (e.target || e.srcElement)) || !1;
        }),
        (this.hasParent = function (e, t) {
          if (!e) return !1;
          for (var i = e.target || e.srcElement || e || !1; i && i.id != t; )
            i = i.parentNode || !1;
          return !1 !== i;
        });
      var a = { thin: 1, medium: 3, thick: 5 };
      function r(e, t, i) {
        var e = e.css(t),
          t = parseFloat(e);
        return isNaN(t)
          ? ((e =
              3 == (t = a[e] || 0)
                ? i
                  ? g.win.outerHeight() - g.win.innerHeight()
                  : g.win.outerWidth() - g.win.innerWidth()
                : 1),
            g.isie8 && t && (t += 1),
            e ? t : 0)
          : t;
      }
      (this.getDocumentScrollOffset = function () {
        return {
          top: P.pageYOffset || M.documentElement.scrollTop,
          left: P.pageXOffset || M.documentElement.scrollLeft,
        };
      }),
        (this.getOffset = function () {
          if (g.isfixed)
            return (
              (t = g.win.offset()),
              (e = g.getDocumentScrollOffset()),
              (t.top -= e.top),
              (t.left -= e.left),
              t
            );
          var e = g.win.offset();
          if (!g.viewport) return e;
          var t = g.viewport.offset();
          return { top: e.top - t.top, left: e.left - t.left };
        }),
        (this.updateScrollBar = function (e) {
          var t, i, o;
          g.ishwscroll
            ? (g.rail.css({
                height:
                  g.win.innerHeight() -
                  (b.railpadding.top + b.railpadding.bottom),
              }),
              g.railh &&
                g.railh.css({
                  width:
                    g.win.innerWidth() -
                    (b.railpadding.left + b.railpadding.right),
                }))
            : (((o = {
                top: (i = g.getOffset()).top,
                left: i.left - (b.railpadding.left + b.railpadding.right),
              }).top += r(g.win, "border-top-width", !0)),
              (o.left += g.rail.align
                ? g.win.outerWidth() -
                  r(g.win, "border-right-width") -
                  g.rail.width
                : r(g.win, "border-left-width")),
              (t = b.railoffset) &&
                (t.top && (o.top += t.top), t.left && (o.left += t.left)),
              g.railslocked ||
                g.rail.css({
                  top: o.top,
                  left: o.left,
                  height:
                    (e ? e.h : g.win.innerHeight()) -
                    (b.railpadding.top + b.railpadding.bottom),
                }),
              g.zoom &&
                g.zoom.css({
                  top: o.top + 1,
                  left:
                    1 == g.rail.align ? o.left - 20 : o.left + g.rail.width + 4,
                }),
              g.railh &&
                !g.railslocked &&
                ((o = { top: i.top, left: i.left }),
                (t = b.railhoffset) &&
                  (t.top && (o.top += t.top), t.left && (o.left += t.left)),
                (e = g.railh.align
                  ? o.top +
                    r(g.win, "border-top-width", !0) +
                    g.win.innerHeight() -
                    g.railh.height
                  : o.top + r(g.win, "border-top-width", !0)),
                (i = o.left + r(g.win, "border-left-width")),
                g.railh.css({
                  top: e - (b.railpadding.top + b.railpadding.bottom),
                  left: i,
                  width: g.railh.width,
                })));
        }),
        (this.doRailClick = function (e, t, i) {
          var o, s;
          g.railslocked ||
            (g.cancelEvent(e),
            "pageY" in e ||
              ((e.pageX = e.clientX + M.documentElement.scrollLeft),
              (e.pageY = e.clientY + M.documentElement.scrollTop)),
            t
              ? ((o = i ? g.doScrollLeft : g.doScrollTop),
                (s = i
                  ? (e.pageX - g.railh.offset().left - g.cursorwidth / 2) *
                    g.scrollratio.x
                  : (e.pageY - g.rail.offset().top - g.cursorheight / 2) *
                    g.scrollratio.y),
                g.unsynched("relativexy"),
                o(0 | s))
              : ((o = i ? g.doScrollLeftBy : g.doScrollBy),
                (s = i ? g.scroll.x : g.scroll.y),
                (t = i
                  ? e.pageX - g.railh.offset().left
                  : e.pageY - g.rail.offset().top),
                (e = i ? g.view.w : g.view.h),
                o(t <= s ? e : -e)));
        }),
        (g.newscrolly = g.newscrollx = 0),
        (g.hasanimationframe = "requestAnimationFrame" in P),
        (g.hascancelanimationframe = "cancelAnimationFrame" in P),
        (g.hasborderbox = !1),
        (this.init = function () {
          if (((g.saved.css = []), w.isoperamini)) return !0;
          if (w.isandroid && !("hidden" in M)) return !0;
          (b.emulatetouch = b.emulatetouch || b.touchbehavior),
            (g.hasborderbox =
              P.getComputedStyle &&
              "border-box" === P.getComputedStyle(M.body)["box-sizing"]);
          var e,
            i = { "overflow-y": "hidden" };
          if (
            ((w.isie11 || w.isie10) && (i["-ms-overflow-style"] = "none"),
            g.ishwscroll &&
              (this.doc.css(
                w.transitionstyle,
                w.prefixstyle + "transform 0ms ease-out"
              ),
              w.transitionend &&
                g.bind(g.doc, w.transitionend, g.onScrollTransitionEnd, !1)),
            (g.zindex = "auto"),
            g.ispage || "auto" != b.zindex
              ? (g.zindex = b.zindex)
              : (g.zindex =
                  (function () {
                    var e = g.win;
                    if ("zIndex" in e) return e.zIndex();
                    for (; 0 < e.length; ) {
                      if (9 == e[0].nodeType) return !1;
                      var t = e.css("zIndex");
                      if (!isNaN(t) && 0 !== t) return parseInt(t);
                      e = e.parent();
                    }
                    return !1;
                  })() || "auto"),
            !g.ispage && "auto" != g.zindex && g.zindex > E && (E = g.zindex),
            g.isie &&
              0 === g.zindex &&
              "auto" == b.zindex &&
              (g.zindex = "auto"),
            !g.ispage || !w.isieold)
          ) {
            var t = g.docscroll,
              o =
                (g.ispage && (t = g.haswrapper ? g.win : g.doc),
                g.css(t, i),
                g.ispage && (w.isie11 || w.isie) && g.css(z("html"), i),
                !w.isios ||
                  g.ispage ||
                  g.haswrapper ||
                  g.css(v, { "-webkit-overflow-scrolling": "touch" }),
                z(M.createElement("div"))),
              s =
                (o.css({
                  position: "relative",
                  top: 0,
                  float: "right",
                  width: b.cursorwidth,
                  height: 0,
                  "background-color": b.cursorcolor,
                  border: b.cursorborder,
                  "background-clip": "padding-box",
                  "-webkit-border-radius": b.cursorborderradius,
                  "-moz-border-radius": b.cursorborderradius,
                  "border-radius": b.cursorborderradius,
                }),
                o.addClass("nicescroll-cursors"),
                (g.cursor = o),
                z(M.createElement("div")));
            s.attr("id", g.id),
              s.addClass("nicescroll-rails nicescroll-rails-vr");
            var n,
              a,
              r,
              l = ["left", "right", "top", "bottom"];
            for (r in l)
              (n = b.railpadding[(a = l[r])] || 0) &&
                s.css("padding-" + a, n + "px");
            s.append(o),
              (s.width = Math.max(parseFloat(b.cursorwidth), o.outerWidth())),
              s.css({
                width: s.width + "px",
                zIndex: g.zindex,
                background: b.background,
                cursor: "default",
              }),
              (s.visibility = !0),
              (s.scrollable = !0),
              (s.align = "left" == b.railalign ? 0 : 1),
              (g.rail = s);
            var c, d, h, u, p, m, f;
            g.rail.drag = !1;
            !b.boxzoom ||
              g.ispage ||
              w.isieold ||
              ((d = M.createElement("div")),
              g.bind(d, "click", g.doZoom),
              g.bind(d, "mouseenter", function () {
                g.zoom.css("opacity", b.cursoropacitymax);
              }),
              g.bind(d, "mouseleave", function () {
                g.zoom.css("opacity", b.cursoropacitymin);
              }),
              (g.zoom = z(d)),
              g.zoom.css({
                cursor: "pointer",
                zIndex: g.zindex,
                backgroundImage: "url(" + b.scriptpath + "zoomico.png)",
                height: 18,
                width: 18,
                backgroundPosition: "0 0",
              }),
              b.dblclickzoom && g.bind(g.win, "dblclick", g.doZoom),
              w.cantouch &&
                b.gesturezoom &&
                ((g.ongesturezoom = function (e) {
                  return (
                    1.5 < e.scale && g.doZoomIn(e),
                    e.scale < 0.8 && g.doZoomOut(e),
                    g.cancelEvent(e)
                  );
                }),
                g.bind(g.win, "gestureend", g.ongesturezoom))),
              (g.railh = !1),
              b.horizrailenabled &&
                (g.css(t, { overflowX: "hidden" }),
                (o = z(M.createElement("div"))).css({
                  position: "absolute",
                  top: 0,
                  height: b.cursorwidth,
                  width: 0,
                  backgroundColor: b.cursorcolor,
                  border: b.cursorborder,
                  backgroundClip: "padding-box",
                  "-webkit-border-radius": b.cursorborderradius,
                  "-moz-border-radius": b.cursorborderradius,
                  "border-radius": b.cursorborderradius,
                }),
                w.isieold && o.css("overflow", "hidden"),
                o.addClass("nicescroll-cursors"),
                (g.cursorh = o),
                (c = z(M.createElement("div"))).attr("id", g.id + "-hr"),
                c.addClass("nicescroll-rails nicescroll-rails-hr"),
                (c.height = Math.max(
                  parseFloat(b.cursorwidth),
                  o.outerHeight()
                )),
                c.css({
                  height: c.height + "px",
                  zIndex: g.zindex,
                  background: b.background,
                }),
                c.append(o),
                (c.visibility = !0),
                (c.scrollable = !0),
                (c.align = "top" == b.railvalign ? 0 : 1),
                (g.railh = c),
                (g.railh.drag = !1)),
              g.ispage
                ? (s.css({ position: "fixed", top: 0, height: "100%" }),
                  s.css(s.align ? { right: 0 } : { left: 0 }),
                  g.body.append(s),
                  g.railh &&
                    (c.css({ position: "fixed", left: 0, width: "100%" }),
                    c.css(c.align ? { bottom: 0 } : { top: 0 }),
                    g.body.append(c)))
                : (g.ishwscroll
                    ? ("static" == g.win.css("position") &&
                        g.css(g.win, { position: "relative" }),
                      (d = "HTML" == g.win[0].nodeName ? g.body : g.win),
                      z(d).scrollTop(0).scrollLeft(0),
                      g.zoom &&
                        (g.zoom.css({
                          position: "absolute",
                          top: 1,
                          right: 0,
                          "margin-right": s.width + 4,
                        }),
                        d.append(g.zoom)),
                      s.css({ position: "absolute", top: 0 }),
                      s.css(s.align ? { right: 0 } : { left: 0 }),
                      d.append(s),
                      c &&
                        (c.css({ position: "absolute", left: 0, bottom: 0 }),
                        c.css(c.align ? { bottom: 0 } : { top: 0 }),
                        d.append(c)))
                    : ((g.isfixed = "fixed" == g.win.css("position")),
                      (t = g.isfixed ? "fixed" : "absolute"),
                      g.isfixed || (g.viewport = g.getViewport(g.win[0])),
                      g.viewport &&
                        ((g.body = g.viewport),
                        /fixed|absolute/.test(g.viewport.css("position")) ||
                          g.css(g.viewport, { position: "relative" })),
                      s.css({ position: t }),
                      g.zoom && g.zoom.css({ position: t }),
                      g.updateScrollBar(),
                      g.body.append(s),
                      g.zoom && g.body.append(g.zoom),
                      g.railh && (c.css({ position: t }), g.body.append(c))),
                  w.isios &&
                    g.css(g.win, {
                      "-webkit-tap-highlight-color": "rgba(0,0,0,0)",
                      "-webkit-touch-callout": "none",
                    }),
                  b.disableoutline &&
                    (w.isie && g.win.attr("hideFocus", "true"),
                    w.iswebkit && g.win.css("outline", "none"))),
              !1 === b.autohidemode
                ? ((g.autohidedom = !1),
                  g.rail.css({ opacity: b.cursoropacitymax }),
                  g.railh && g.railh.css({ opacity: b.cursoropacitymax }))
                : !0 === b.autohidemode || "leave" === b.autohidemode
                ? ((g.autohidedom = z().add(g.rail)),
                  w.isie8 && (g.autohidedom = g.autohidedom.add(g.cursor)),
                  g.railh && (g.autohidedom = g.autohidedom.add(g.railh)),
                  g.railh &&
                    w.isie8 &&
                    (g.autohidedom = g.autohidedom.add(g.cursorh)))
                : "scroll" == b.autohidemode
                ? ((g.autohidedom = z().add(g.rail)),
                  g.railh && (g.autohidedom = g.autohidedom.add(g.railh)))
                : "cursor" == b.autohidemode
                ? ((g.autohidedom = z().add(g.cursor)),
                  g.railh && (g.autohidedom = g.autohidedom.add(g.cursorh)))
                : "hidden" == b.autohidemode &&
                  ((g.autohidedom = !1), g.hide(), (g.railslocked = !1)),
              (w.cantouch ||
                g.istouchcapable ||
                b.emulatetouch ||
                w.hasmstouch) &&
                ((g.scrollmom = new I(g)),
                (g.ontouchstart = function (e) {
                  if (g.locked) return !1;
                  if (
                    e.pointerType &&
                    ("mouse" === e.pointerType ||
                      e.pointerType === e.MSPOINTER_TYPE_MOUSE)
                  )
                    return !1;
                  if (
                    ((g.hasmoving = !1),
                    g.scrollmom.timer &&
                      (g.triggerScrollEnd(), g.scrollmom.stop()),
                    !g.railslocked)
                  ) {
                    var t = g.getTarget(e);
                    if (t)
                      if (/INPUT/i.test(t.nodeName) && /range/i.test(t.type))
                        return g.stopPropagation(e);
                    var i,
                      o,
                      s,
                      n = "mousedown" === e.type;
                    if (
                      (!("clientX" in e) &&
                        "changedTouches" in e &&
                        ((e.clientX = e.changedTouches[0].clientX),
                        (e.clientY = e.changedTouches[0].clientY)),
                      g.forcescreen &&
                        (((e = { original: (s = e).original || e }).clientX =
                          s.screenX),
                        (e.clientY = s.screenY)),
                      (g.rail.drag = {
                        x: e.clientX,
                        y: e.clientY,
                        sx: g.scroll.x,
                        sy: g.scroll.y,
                        st: g.getScrollTop(),
                        sl: g.getScrollLeft(),
                        pt: 2,
                        dl: !1,
                        tg: t,
                      }),
                      g.ispage || !b.directionlockdeadzone
                        ? (g.rail.drag.dl = "f")
                        : ((s = L.width()),
                          (i = L.height()),
                          (i = (o = g.getContentSize()).h - i),
                          (o = o.w - s),
                          g.rail.scrollable && !g.railh.scrollable
                            ? (g.rail.drag.ck = 0 < i && "v")
                            : !g.rail.scrollable && g.railh.scrollable
                            ? (g.rail.drag.ck = 0 < o && "h")
                            : (g.rail.drag.ck = !1)),
                      b.emulatetouch &&
                        g.isiframe &&
                        w.isie &&
                        ((s = g.win.position()),
                        (g.rail.drag.x += s.left),
                        (g.rail.drag.y += s.top)),
                      (g.hasmoving = !1),
                      (g.lastmouseup = !1),
                      g.scrollmom.reset(e.clientX, e.clientY),
                      t && n)
                    ) {
                      if (!/INPUT|SELECT|BUTTON|TEXTAREA/i.test(t.nodeName))
                        return (
                          w.hasmousecapture && t.setCapture(),
                          b.emulatetouch
                            ? (t.onclick &&
                                !t._onclick &&
                                ((t._onclick = t.onclick),
                                (t.onclick = function (e) {
                                  if (g.hasmoving) return !1;
                                  t._onclick.call(this, e);
                                })),
                              g.cancelEvent(e))
                            : g.stopPropagation(e)
                        );
                      /SUBMIT|CANCEL|BUTTON/i.test(z(t).attr("type")) &&
                        (g.preventclick = { tg: t, click: !1 });
                    }
                  }
                }),
                (g.ontouchend = function (e) {
                  if (2 == g.rail.drag.pt) {
                    if (
                      e.pointerType &&
                      ("mouse" === e.pointerType ||
                        e.pointerType === e.MSPOINTER_TYPE_MOUSE)
                    )
                      return !1;
                    g.rail.drag = !1;
                    var t = "mouseup" === e.type;
                    return g.hasmoving &&
                      (g.scrollmom.doMomentum(),
                      (g.lastmouseup = !0),
                      g.hideCursor(),
                      w.hasmousecapture && M.releaseCapture(),
                      t)
                      ? g.cancelEvent(e)
                      : void 0;
                  }
                  if (1 == g.rail.drag.pt) return g.onmouseup(e);
                }),
                (h = b.emulatetouch && g.isiframe && !w.hasmousecapture),
                (u = (0.3 * b.directionlockdeadzone) | 0),
                (g.ontouchmove = function (e, t) {
                  if (
                    e.targetTouches &&
                    b.preventmultitouchscrolling &&
                    1 < e.targetTouches.length
                  )
                    return !0;
                  if (
                    e.pointerType &&
                    ("mouse" === e.pointerType ||
                      e.pointerType === e.MSPOINTER_TYPE_MOUSE)
                  )
                    return !0;
                  if (2 != g.rail.drag.pt)
                    return 1 == g.rail.drag.pt ? g.onmousemove(e) : void 0;
                  "changedTouches" in e &&
                    ((e.clientX = e.changedTouches[0].clientX),
                    (e.clientY = e.changedTouches[0].clientY)),
                    (r = s = 0),
                    h &&
                      !t &&
                      ((r = -(t = g.win.position()).left), (s = -t.top));
                  var i = e.clientY + s,
                    t = i - g.rail.drag.y,
                    o = e.clientX + r,
                    s = o - g.rail.drag.x,
                    n = g.rail.drag.st - t;
                  if (g.ishwscroll && b.bouncescroll)
                    n < 0
                      ? (n = Math.round(n / 2))
                      : n > g.page.maxh &&
                        (n = g.page.maxh + Math.round((n - g.page.maxh) / 2));
                  else if (
                    (n < 0
                      ? (i = n = 0)
                      : n > g.page.maxh && ((n = g.page.maxh), (i = 0)),
                    0 === i && !g.hasmoving)
                  )
                    return g.ispage || (g.rail.drag = !1), !0;
                  var a = g.getScrollLeft();
                  if (
                    (g.railh &&
                      g.railh.scrollable &&
                      ((a = g.isrtlmode
                        ? s - g.rail.drag.sl
                        : g.rail.drag.sl - s),
                      g.ishwscroll && b.bouncescroll
                        ? a < 0
                          ? (a = Math.round(a / 2))
                          : a > g.page.maxw &&
                            (a =
                              g.page.maxw + Math.round((a - g.page.maxw) / 2))
                        : (a < 0 && (o = a = 0),
                          a > g.page.maxw && ((a = g.page.maxw), (o = 0)))),
                    !g.hasmoving)
                  ) {
                    if (
                      g.rail.drag.y === e.clientY &&
                      g.rail.drag.x === e.clientX
                    )
                      return g.cancelEvent(e);
                    var r = Math.abs(t),
                      t = Math.abs(s),
                      s = b.directionlockdeadzone;
                    if (
                      (g.rail.drag.ck
                        ? "v" == g.rail.drag.ck
                          ? s < t && r <= u
                            ? (g.rail.drag = !1)
                            : s < r && (g.rail.drag.dl = "v")
                          : "h" == g.rail.drag.ck &&
                            (s < r && t <= u
                              ? (g.rail.drag = !1)
                              : s < t && (g.rail.drag.dl = "h"))
                        : s < r && s < t
                        ? (g.rail.drag.dl = "f")
                        : s < r
                        ? (g.rail.drag.dl = u < t ? "f" : "v")
                        : s < t && (g.rail.drag.dl = u < r ? "f" : "h"),
                      !g.rail.drag.dl)
                    )
                      return g.cancelEvent(e);
                    g.triggerScrollStart(e.clientX, e.clientY, 0, 0, 0),
                      (g.hasmoving = !0);
                  }
                  return (
                    g.preventclick &&
                      !g.preventclick.click &&
                      ((g.preventclick.click = g.preventclick.tg.onclick || !1),
                      (g.preventclick.tg.onclick = g.onpreventclick)),
                    g.rail.drag.dl &&
                      ("v" == g.rail.drag.dl
                        ? (a = g.rail.drag.sl)
                        : "h" == g.rail.drag.dl && (n = g.rail.drag.st)),
                    g.synched("touchmove", function () {
                      g.rail.drag &&
                        2 == g.rail.drag.pt &&
                        (g.prepareTransition && g.resetTransition(),
                        g.rail.scrollable && g.setScrollTop(n),
                        g.scrollmom.update(o, i),
                        g.railh && g.railh.scrollable
                          ? (g.setScrollLeft(a), g.showCursor(n, a))
                          : g.showCursor(n),
                        w.isie10 && M.selection.clear());
                    }),
                    g.cancelEvent(e)
                  );
                }),
                (g.ontouchstartCursor = function (e, t) {
                  if (!g.rail.drag || 3 == g.rail.drag.pt) {
                    if (g.locked) return g.cancelEvent(e);
                    g.cancelScroll(),
                      (g.rail.drag = {
                        x: e.touches[0].clientX,
                        y: e.touches[0].clientY,
                        sx: g.scroll.x,
                        sy: g.scroll.y,
                        pt: 3,
                        hr: !!t,
                      });
                    t = g.getTarget(e);
                    return (
                      !g.ispage && w.hasmousecapture && t.setCapture(),
                      g.isiframe &&
                        !w.hasmousecapture &&
                        ((g.saved.csspointerevents =
                          g.doc.css("pointer-events")),
                        g.css(g.doc, { "pointer-events": "none" })),
                      g.cancelEvent(e)
                    );
                  }
                }),
                (g.ontouchendCursor = function (e) {
                  if (
                    g.rail.drag &&
                    (w.hasmousecapture && M.releaseCapture(),
                    g.isiframe &&
                      !w.hasmousecapture &&
                      g.doc.css("pointer-events", g.saved.csspointerevents),
                    3 == g.rail.drag.pt)
                  )
                    return (g.rail.drag = !1), g.cancelEvent(e);
                }),
                (g.ontouchmoveCursor = function (e) {
                  var t;
                  if (g.rail.drag && 3 == g.rail.drag.pt)
                    return (
                      (g.cursorfreezed = !0),
                      g.rail.drag.hr
                        ? ((g.scroll.x =
                            g.rail.drag.sx +
                            (e.touches[0].clientX - g.rail.drag.x)),
                          g.scroll.x < 0 && (g.scroll.x = 0),
                          (t = g.scrollvaluemaxw),
                          g.scroll.x > t && (g.scroll.x = t))
                        : ((g.scroll.y =
                            g.rail.drag.sy +
                            (e.touches[0].clientY - g.rail.drag.y)),
                          g.scroll.y < 0 && (g.scroll.y = 0),
                          (t = g.scrollvaluemax),
                          g.scroll.y > t && (g.scroll.y = t)),
                      g.synched("touchmove", function () {
                        g.rail.drag &&
                          3 == g.rail.drag.pt &&
                          (g.showCursor(),
                          g.rail.drag.hr
                            ? g.doScrollLeft(
                                Math.round(g.scroll.x * g.scrollratio.x),
                                b.cursordragspeed
                              )
                            : g.doScrollTop(
                                Math.round(g.scroll.y * g.scrollratio.y),
                                b.cursordragspeed
                              ));
                      }),
                      g.cancelEvent(e)
                    );
                })),
              (g.onmousedown = function (e, t) {
                if (!g.rail.drag || 1 == g.rail.drag.pt) {
                  if (g.railslocked) return g.cancelEvent(e);
                  g.cancelScroll(),
                    (g.rail.drag = {
                      x: e.clientX,
                      y: e.clientY,
                      sx: g.scroll.x,
                      sy: g.scroll.y,
                      pt: 1,
                      hr: t || !1,
                    });
                  t = g.getTarget(e);
                  return (
                    w.hasmousecapture && t.setCapture(),
                    g.isiframe &&
                      !w.hasmousecapture &&
                      ((g.saved.csspointerevents = g.doc.css("pointer-events")),
                      g.css(g.doc, { "pointer-events": "none" })),
                    (g.hasmoving = !1),
                    g.cancelEvent(e)
                  );
                }
              }),
              (g.onmouseup = function (e) {
                if (g.rail.drag)
                  return (
                    1 != g.rail.drag.pt ||
                    (w.hasmousecapture && M.releaseCapture(),
                    g.isiframe &&
                      !w.hasmousecapture &&
                      g.doc.css("pointer-events", g.saved.csspointerevents),
                    (g.rail.drag = !1),
                    (g.cursorfreezed = !1),
                    g.hasmoving && g.triggerScrollEnd(),
                    g.cancelEvent(e))
                  );
              }),
              (g.onmousemove = function (e) {
                var t;
                if (g.rail.drag) {
                  if (1 === g.rail.drag.pt)
                    return w.ischrome && 0 === e.which
                      ? g.onmouseup(e)
                      : ((g.cursorfreezed = !0),
                        g.hasmoving ||
                          g.triggerScrollStart(e.clientX, e.clientY, 0, 0, 0),
                        (g.hasmoving = !0),
                        g.rail.drag.hr
                          ? ((g.scroll.x =
                              g.rail.drag.sx + (e.clientX - g.rail.drag.x)),
                            g.scroll.x < 0 && (g.scroll.x = 0),
                            (t = g.scrollvaluemaxw),
                            g.scroll.x > t && (g.scroll.x = t))
                          : ((g.scroll.y =
                              g.rail.drag.sy + (e.clientY - g.rail.drag.y)),
                            g.scroll.y < 0 && (g.scroll.y = 0),
                            (t = g.scrollvaluemax),
                            g.scroll.y > t && (g.scroll.y = t)),
                        g.synched("mousemove", function () {
                          g.cursorfreezed &&
                            (g.showCursor(),
                            g.rail.drag.hr
                              ? g.scrollLeft(
                                  Math.round(g.scroll.x * g.scrollratio.x)
                                )
                              : g.scrollTop(
                                  Math.round(g.scroll.y * g.scrollratio.y)
                                ));
                        }),
                        g.cancelEvent(e));
                } else g.checkarea = 0;
              }),
              w.cantouch || b.emulatetouch
                ? ((g.onpreventclick = function (e) {
                    if (g.preventclick)
                      return (
                        (g.preventclick.tg.onclick = g.preventclick.click),
                        (g.preventclick = !1),
                        g.cancelEvent(e)
                      );
                  }),
                  (g.onclick =
                    !w.isios &&
                    function (e) {
                      return (
                        !g.lastmouseup ||
                        ((g.lastmouseup = !1), g.cancelEvent(e))
                      );
                    }),
                  b.grabcursorenabled &&
                    w.cursorgrabvalue &&
                    (g.css(g.ispage ? g.doc : g.win, {
                      cursor: w.cursorgrabvalue,
                    }),
                    g.css(g.rail, { cursor: w.cursorgrabvalue })))
                : ((p = function (e) {
                    var t;
                    g.selectiondrag &&
                      (e &&
                        ((t = g.win.outerHeight()) <=
                          (e =
                            0 < (e = e.pageY - g.selectiondrag.top) && e < t
                              ? 0
                              : e) && (e -= t),
                        (g.selectiondrag.df = e)),
                      0 !== g.selectiondrag.df &&
                        ((t = ((-2 * g.selectiondrag.df) / 6) | 0),
                        g.doScrollBy(t),
                        g.debounced(
                          "doselectionscroll",
                          function () {
                            p();
                          },
                          50
                        )));
                  }),
                  "getSelection" in M
                    ? (g.hasTextSelected = function () {
                        return 0 < M.getSelection().rangeCount;
                      })
                    : "selection" in M
                    ? (g.hasTextSelected = function () {
                        return "None" != M.selection.type;
                      })
                    : (g.hasTextSelected = function () {
                        return !1;
                      }),
                  (g.onselectionstart = function (e) {
                    g.ispage || (g.selectiondrag = g.win.offset());
                  }),
                  (g.onselectionend = function (e) {
                    g.selectiondrag = !1;
                  }),
                  (g.onselectiondrag = function (e) {
                    g.selectiondrag &&
                      g.hasTextSelected() &&
                      g.debounced(
                        "selectionscroll",
                        function () {
                          p(e);
                        },
                        250
                      );
                  })),
              w.hasw3ctouch
                ? (g.css(g.ispage ? z("html") : g.win, {
                    "touch-action": "none",
                  }),
                  g.css(g.rail, { "touch-action": "none" }),
                  g.css(g.cursor, { "touch-action": "none" }),
                  g.bind(g.win, "pointerdown", g.ontouchstart),
                  g.bind(M, "pointerup", g.ontouchend),
                  g.delegate(M, "pointermove", g.ontouchmove))
                : w.hasmstouch
                ? (g.css(g.ispage ? z("html") : g.win, {
                    "-ms-touch-action": "none",
                  }),
                  g.css(g.rail, { "-ms-touch-action": "none" }),
                  g.css(g.cursor, { "-ms-touch-action": "none" }),
                  g.bind(g.win, "MSPointerDown", g.ontouchstart),
                  g.bind(M, "MSPointerUp", g.ontouchend),
                  g.delegate(M, "MSPointerMove", g.ontouchmove),
                  g.bind(g.cursor, "MSGestureHold", function (e) {
                    e.preventDefault();
                  }),
                  g.bind(g.cursor, "contextmenu", function (e) {
                    e.preventDefault();
                  }))
                : w.cantouch &&
                  (g.bind(g.win, "touchstart", g.ontouchstart, !1, !0),
                  g.bind(M, "touchend", g.ontouchend, !1, !0),
                  g.bind(M, "touchcancel", g.ontouchend, !1, !0),
                  g.delegate(M, "touchmove", g.ontouchmove, !1, !0)),
              b.emulatetouch &&
                (g.bind(g.win, "mousedown", g.ontouchstart, !1, !0),
                g.bind(M, "mouseup", g.ontouchend, !1, !0),
                g.bind(M, "mousemove", g.ontouchmove, !1, !0)),
              (!b.cursordragontouch && (w.cantouch || b.emulatetouch)) ||
                (g.rail.css({ cursor: "default" }),
                g.railh && g.railh.css({ cursor: "default" }),
                g.jqbind(g.rail, "mouseenter", function () {
                  if (!g.ispage && !g.win.is(":visible")) return !1;
                  g.canshowonmouseevent && g.showCursor(), (g.rail.active = !0);
                }),
                g.jqbind(g.rail, "mouseleave", function () {
                  (g.rail.active = !1), g.rail.drag || g.hideCursor();
                }),
                b.sensitiverail &&
                  (g.bind(g.rail, "click", function (e) {
                    g.doRailClick(e, !1, !1);
                  }),
                  g.bind(g.rail, "dblclick", function (e) {
                    g.doRailClick(e, !0, !1);
                  }),
                  g.bind(g.cursor, "click", function (e) {
                    g.cancelEvent(e);
                  }),
                  g.bind(g.cursor, "dblclick", function (e) {
                    g.cancelEvent(e);
                  })),
                g.railh &&
                  (g.jqbind(g.railh, "mouseenter", function () {
                    if (!g.ispage && !g.win.is(":visible")) return !1;
                    g.canshowonmouseevent && g.showCursor(),
                      (g.rail.active = !0);
                  }),
                  g.jqbind(g.railh, "mouseleave", function () {
                    (g.rail.active = !1), g.rail.drag || g.hideCursor();
                  }),
                  b.sensitiverail &&
                    (g.bind(g.railh, "click", function (e) {
                      g.doRailClick(e, !1, !0);
                    }),
                    g.bind(g.railh, "dblclick", function (e) {
                      g.doRailClick(e, !0, !0);
                    }),
                    g.bind(g.cursorh, "click", function (e) {
                      g.cancelEvent(e);
                    }),
                    g.bind(g.cursorh, "dblclick", function (e) {
                      g.cancelEvent(e);
                    })))),
              b.cursordragontouch &&
                (this.istouchcapable || w.cantouch) &&
                (g.bind(g.cursor, "touchstart", g.ontouchstartCursor),
                g.bind(g.cursor, "touchmove", g.ontouchmoveCursor),
                g.bind(g.cursor, "touchend", g.ontouchendCursor),
                g.cursorh &&
                  g.bind(g.cursorh, "touchstart", function (e) {
                    g.ontouchstartCursor(e, !0);
                  }),
                g.cursorh &&
                  g.bind(g.cursorh, "touchmove", g.ontouchmoveCursor),
                g.cursorh && g.bind(g.cursorh, "touchend", g.ontouchendCursor)),
              b.emulatetouch || w.isandroid || w.isios
                ? (g.bind(
                    w.hasmousecapture ? g.win : M,
                    "mouseup",
                    g.ontouchend
                  ),
                  g.onclick && g.bind(M, "click", g.onclick),
                  b.cursordragontouch
                    ? (g.bind(g.cursor, "mousedown", g.onmousedown),
                      g.bind(g.cursor, "mouseup", g.onmouseup),
                      g.cursorh &&
                        g.bind(g.cursorh, "mousedown", function (e) {
                          g.onmousedown(e, !0);
                        }),
                      g.cursorh && g.bind(g.cursorh, "mouseup", g.onmouseup))
                    : (g.bind(g.rail, "mousedown", function (e) {
                        e.preventDefault();
                      }),
                      g.railh &&
                        g.bind(g.railh, "mousedown", function (e) {
                          e.preventDefault();
                        })))
                : (g.bind(
                    w.hasmousecapture ? g.win : M,
                    "mouseup",
                    g.onmouseup
                  ),
                  g.bind(M, "mousemove", g.onmousemove),
                  g.onclick && g.bind(M, "click", g.onclick),
                  g.bind(g.cursor, "mousedown", g.onmousedown),
                  g.bind(g.cursor, "mouseup", g.onmouseup),
                  g.railh &&
                    (g.bind(g.cursorh, "mousedown", function (e) {
                      g.onmousedown(e, !0);
                    }),
                    g.bind(g.cursorh, "mouseup", g.onmouseup)),
                  !g.ispage &&
                    b.enablescrollonselection &&
                    (g.bind(g.win[0], "mousedown", g.onselectionstart),
                    g.bind(M, "mouseup", g.onselectionend),
                    g.bind(g.cursor, "mouseup", g.onselectionend),
                    g.cursorh && g.bind(g.cursorh, "mouseup", g.onselectionend),
                    g.bind(M, "mousemove", g.onselectiondrag)),
                  g.zoom &&
                    (g.jqbind(g.zoom, "mouseenter", function () {
                      g.canshowonmouseevent && g.showCursor(),
                        (g.rail.active = !0);
                    }),
                    g.jqbind(g.zoom, "mouseleave", function () {
                      (g.rail.active = !1), g.rail.drag || g.hideCursor();
                    }))),
              b.enablemousewheel &&
                (g.isiframe ||
                  g.mousewheel(w.isie && g.ispage ? M : g.win, g.onmousewheel),
                g.mousewheel(g.rail, g.onmousewheel),
                g.railh && g.mousewheel(g.railh, g.onmousewheelhr)),
              g.ispage ||
                w.cantouch ||
                /HTML|^BODY/.test(g.win[0].nodeName) ||
                (g.bind(g.win, "focus", function (e) {
                  (k = g.getTarget(e).id || g.getTarget(e) || !1),
                    (g.hasfocus = !0),
                    g.canshowonmouseevent && g.noticeCursor();
                }),
                g.bind(g.win, "blur", function (e) {
                  (k = !1), (g.hasfocus = !1);
                }),
                g.bind(g.win, "mouseenter", function (e) {
                  (T = g.getTarget(e).id || g.getTarget(e) || !1),
                    (g.hasmousefocus = !0),
                    g.canshowonmouseevent && g.noticeCursor();
                }),
                g.bind(g.win, "mouseleave", function (e) {
                  (T = !1),
                    (g.hasmousefocus = !1),
                    g.rail.drag || g.hideCursor();
                })),
              (g.onkeypress = function (e) {
                if (g.railslocked && 0 === g.page.maxh) return !0;
                e = e || P.event;
                var t = g.getTarget(e);
                if (
                  t &&
                  /INPUT|TEXTAREA|SELECT|OPTION/.test(t.nodeName) &&
                  (!(t.getAttribute("type") || t.type || !1) ||
                    !/submit|button|cancel/i.tp)
                )
                  return !0;
                if (z(t).attr("contenteditable")) return !0;
                if (
                  g.hasfocus ||
                  (g.hasmousefocus && !k) ||
                  (g.ispage && !k && !T)
                ) {
                  t = e.keyCode;
                  if (g.railslocked && 27 != t) return g.cancelEvent(e);
                  var i = e.ctrlKey || !1,
                    o = e.shiftKey || !1,
                    s = !1;
                  switch (t) {
                    case 38:
                    case 63233:
                      g.doScrollBy(72), (s = !0);
                      break;
                    case 40:
                    case 63235:
                      g.doScrollBy(-72), (s = !0);
                      break;
                    case 37:
                    case 63232:
                      g.railh &&
                        (i ? g.doScrollLeft(0) : g.doScrollLeftBy(72),
                        (s = !0));
                      break;
                    case 39:
                    case 63234:
                      g.railh &&
                        (i
                          ? g.doScrollLeft(g.page.maxw)
                          : g.doScrollLeftBy(-72),
                        (s = !0));
                      break;
                    case 33:
                    case 63276:
                      g.doScrollBy(g.view.h), (s = !0);
                      break;
                    case 34:
                    case 63277:
                      g.doScrollBy(-g.view.h), (s = !0);
                      break;
                    case 36:
                    case 63273:
                      g.railh && i ? g.doScrollPos(0, 0) : g.doScrollTo(0),
                        (s = !0);
                      break;
                    case 35:
                    case 63275:
                      g.railh && i
                        ? g.doScrollPos(g.page.maxw, g.page.maxh)
                        : g.doScrollTo(g.page.maxh),
                        (s = !0);
                      break;
                    case 32:
                      b.spacebarenabled &&
                        (o ? g.doScrollBy(g.view.h) : g.doScrollBy(-g.view.h),
                        (s = !0));
                      break;
                    case 27:
                      g.zoomactive && (g.doZoom(), (s = !0));
                  }
                  return s ? g.cancelEvent(e) : void 0;
                }
              }),
              b.enablekeyboard &&
                g.bind(
                  M,
                  w.isopera && !w.isopera12 ? "keypress" : "keydown",
                  g.onkeypress
                ),
              g.bind(M, "keydown", function (e) {
                (!e.ctrlKey && 1) || (g.wheelprevented = !0);
              }),
              g.bind(M, "keyup", function (e) {
                !e.ctrlKey && 1 && (g.wheelprevented = !1);
              }),
              g.bind(P, "blur", function (e) {
                g.wheelprevented = !1;
              }),
              g.bind(P, "resize", g.onscreenresize),
              g.bind(P, "orientationchange", g.onscreenresize),
              g.bind(P, "load", g.lazyResize),
              !w.ischrome ||
                g.ispage ||
                g.haswrapper ||
                ((m = g.win.attr("style")),
                (o = parseFloat(g.win.css("width")) + 1),
                g.win.css("width", o),
                g.synched("chromefix", function () {
                  g.win.attr("style", m);
                })),
              (g.onAttributeChange = function (e) {
                g.lazyResize(g.isieold ? 250 : 30);
              }),
              b.enableobserver &&
                (g.isie11 ||
                  !1 === F ||
                  ((g.observerbody = new F(function (e) {
                    if (
                      (e.forEach(function (e) {
                        if ("attributes" == e.type)
                          return v.hasClass("modal-open") &&
                            v.hasClass("modal-dialog") &&
                            !z.contains(z(".modal-dialog")[0], g.doc[0])
                            ? g.hide()
                            : g.show();
                      }),
                      g.me.clientWidth != g.page.width ||
                        g.me.clientHeight != g.page.height)
                    )
                      return g.lazyResize(30);
                  })),
                  g.observerbody.observe(M.body, {
                    childList: !0,
                    subtree: !0,
                    characterData: !1,
                    attributes: !0,
                    attributeFilter: ["class"],
                  })),
                g.ispage ||
                  g.haswrapper ||
                  ((f = g.win[0]),
                  !1 !== F
                    ? ((g.observer = new F(function (e) {
                        e.forEach(g.onAttributeChange);
                      })),
                      g.observer.observe(f, {
                        childList: !0,
                        characterData: !1,
                        attributes: !0,
                        subtree: !1,
                      }),
                      (g.observerremover = new F(function (e) {
                        e.forEach(function (e) {
                          if (0 < e.removedNodes.length)
                            for (var t in e.removedNodes)
                              if (g && e.removedNodes[t] === f)
                                return g.remove();
                        });
                      })),
                      g.observerremover.observe(f.parentNode, {
                        childList: !0,
                        characterData: !1,
                        attributes: !1,
                        subtree: !1,
                      }))
                    : (g.bind(
                        f,
                        w.isie && !w.isie9
                          ? "propertychange"
                          : "DOMAttrModified",
                        g.onAttributeChange
                      ),
                      w.isie9 &&
                        f.attachEvent("onpropertychange", g.onAttributeChange),
                      g.bind(f, "DOMNodeRemoved", function (e) {
                        e.target === f && g.remove();
                      })))),
              !g.ispage && b.boxzoom && g.bind(P, "resize", g.resizeZoom),
              g.istextarea &&
                (g.bind(g.win, "keydown", g.lazyResize),
                g.bind(g.win, "mouseup", g.lazyResize)),
              g.lazyResize(30);
          }
          "IFRAME" == this.doc[0].nodeName &&
            ((e = function () {
              var e;
              g.iframexd = !1;
              try {
                var t;
                (t =
                  "contentDocument" in this
                    ? this.contentDocument
                    : this.contentWindow._doc).domain;
              } catch (e) {
                t = !(g.iframexd = !0);
              }
              if (g.iframexd)
                return (
                  "console" in P &&
                    console.log("NiceScroll error: policy restriced iframe"),
                  !0
                );
              (g.forcescreen = !0),
                g.isiframe &&
                  ((g.iframe = {
                    doc: z(t),
                    html: g.doc.contents().find("html")[0],
                    body: g.doc.contents().find("body")[0],
                  }),
                  (g.getContentSize = function () {
                    return {
                      w: Math.max(
                        g.iframe.html.scrollWidth,
                        g.iframe.body.scrollWidth
                      ),
                      h: Math.max(
                        g.iframe.html.scrollHeight,
                        g.iframe.body.scrollHeight
                      ),
                    };
                  }),
                  (g.docscroll = z(g.iframe.body))),
                w.isios ||
                  !b.iframeautoresize ||
                  g.isiframe ||
                  (g.win.scrollTop(0),
                  g.doc.height(""),
                  (e = Math.max(
                    t.getElementsByTagName("html")[0].scrollHeight,
                    t.body.scrollHeight
                  )),
                  g.doc.height(e)),
                g.lazyResize(30),
                g.css(z(g.iframe.body), i),
                w.isios &&
                  g.haswrapper &&
                  g.css(z(t.body), {
                    "-webkit-transform": "translate3d(0,0,0)",
                  }),
                "contentWindow" in this
                  ? g.bind(this.contentWindow, "scroll", g.onscroll)
                  : g.bind(t, "scroll", g.onscroll),
                b.enablemousewheel && g.mousewheel(t, g.onmousewheel),
                b.enablekeyboard &&
                  g.bind(t, w.isopera ? "keypress" : "keydown", g.onkeypress),
                w.cantouch
                  ? (g.bind(t, "touchstart", g.ontouchstart),
                    g.bind(t, "touchmove", g.ontouchmove))
                  : b.emulatetouch &&
                    (g.bind(t, "mousedown", g.ontouchstart),
                    g.bind(t, "mousemove", function (e) {
                      return g.ontouchmove(e, !0);
                    }),
                    b.grabcursorenabled &&
                      w.cursorgrabvalue &&
                      g.css(z(t.body), { cursor: w.cursorgrabvalue })),
                g.bind(t, "mouseup", g.ontouchend),
                g.zoom &&
                  (b.dblclickzoom && g.bind(t, "dblclick", g.doZoom),
                  g.ongesturezoom && g.bind(t, "gestureend", g.ongesturezoom));
            }),
            this.doc[0].readyState &&
              "complete" === this.doc[0].readyState &&
              setTimeout(function () {
                e.call(g.doc[0], !1);
              }, 250),
            g.bind(this.doc, "load", e));
        }),
        (this.showCursor = function (e, t) {
          g.cursortimeout &&
            (clearTimeout(g.cursortimeout), (g.cursortimeout = 0)),
            g.rail &&
              (g.autohidedom &&
                (g.autohidedom.stop().css({ opacity: b.cursoropacitymax }),
                (g.cursoractive = !0)),
              (g.rail.drag && 1 == g.rail.drag.pt) ||
                (void 0 !== e &&
                  !1 !== e &&
                  (g.scroll.y = (e / g.scrollratio.y) | 0),
                void 0 !== t && (g.scroll.x = (t / g.scrollratio.x) | 0)),
              g.cursor.css({ height: g.cursorheight, top: g.scroll.y }),
              g.cursorh &&
                ((e = g.hasreversehr
                  ? g.scrollvaluemaxw - g.scroll.x
                  : g.scroll.x),
                g.cursorh.css({
                  width: g.cursorwidth,
                  left:
                    !g.rail.align && g.rail.visibility ? e + g.rail.width : e,
                }),
                (g.cursoractive = !0)),
              g.zoom && g.zoom.stop().css({ opacity: b.cursoropacitymax }));
        }),
        (this.hideCursor = function (e) {
          g.cursortimeout ||
            !g.rail ||
            !g.autohidedom ||
            (g.hasmousefocus && "leave" === b.autohidemode) ||
            (g.cursortimeout = setTimeout(function () {
              (g.rail.active && g.showonmouseevent) ||
                (g.autohidedom.stop().animate({ opacity: b.cursoropacitymin }),
                g.zoom &&
                  g.zoom.stop().animate({ opacity: b.cursoropacitymin }),
                (g.cursoractive = !1)),
                (g.cursortimeout = 0);
            }, e || b.hidecursordelay));
        }),
        (this.noticeCursor = function (e, t, i) {
          g.showCursor(t, i), g.rail.active || g.hideCursor(e);
        }),
        (this.getContentSize = g.ispage
          ? function () {
              return {
                w: Math.max(M.body.scrollWidth, M.documentElement.scrollWidth),
                h: Math.max(
                  M.body.scrollHeight,
                  M.documentElement.scrollHeight
                ),
              };
            }
          : g.haswrapper
          ? function () {
              return { w: g.doc[0].offsetWidth, h: g.doc[0].offsetHeight };
            }
          : function () {
              return {
                w: g.docscroll[0].scrollWidth,
                h: g.docscroll[0].scrollHeight,
              };
            }),
        (this.onResize = function (e, t) {
          if (!g || !g.win) return !1;
          var i = g.page.maxh,
            o = g.page.maxw,
            s = g.view.h,
            n = g.view.w;
          if (
            ((g.view = {
              w: g.ispage ? g.win.width() : g.win[0].clientWidth,
              h: g.ispage ? g.win.height() : g.win[0].clientHeight,
            }),
            (g.page = t || g.getContentSize()),
            (g.page.maxh = Math.max(0, g.page.h - g.view.h)),
            (g.page.maxw = Math.max(0, g.page.w - g.view.w)),
            g.page.maxh == i &&
              g.page.maxw == o &&
              g.view.w == n &&
              g.view.h == s)
          ) {
            if (g.ispage) return g;
            t = g.win.offset();
            if (g.lastposition) {
              i = g.lastposition;
              if (i.top == t.top && i.left == t.left) return g;
            }
            g.lastposition = t;
          }
          return (
            0 === g.page.maxh
              ? (g.hideRail(),
                (g.scrollvaluemax = 0),
                (g.scroll.y = 0),
                (g.scrollratio.y = 0),
                (g.cursorheight = 0),
                g.setScrollTop(0),
                g.rail && (g.rail.scrollable = !1))
              : ((g.page.maxh -= b.railpadding.top + b.railpadding.bottom),
                (g.rail.scrollable = !0)),
            0 === g.page.maxw
              ? (g.hideRailHr(),
                (g.scrollvaluemaxw = 0),
                (g.scroll.x = 0),
                (g.scrollratio.x = 0),
                (g.cursorwidth = 0),
                g.setScrollLeft(0),
                g.railh && (g.railh.scrollable = !1))
              : ((g.page.maxw -= b.railpadding.left + b.railpadding.right),
                g.railh && (g.railh.scrollable = b.horizrailenabled)),
            (g.railslocked =
              g.locked || (0 === g.page.maxh && 0 === g.page.maxw)),
            g.railslocked
              ? (g.ispage || g.updateScrollBar(g.view), !1)
              : (g.hidden ||
                  (g.rail.visibility || g.showRail(),
                  g.railh && !g.railh.visibility && g.showRailHr()),
                g.istextarea &&
                  g.win.css("resize") &&
                  "none" != g.win.css("resize") &&
                  (g.view.h -= 20),
                (g.cursorheight = Math.min(
                  g.view.h,
                  Math.round(g.view.h * (g.view.h / g.page.h))
                )),
                (g.cursorheight =
                  b.cursorfixedheight ||
                  Math.max(b.cursorminheight, g.cursorheight)),
                (g.cursorwidth = Math.min(
                  g.view.w,
                  Math.round(g.view.w * (g.view.w / g.page.w))
                )),
                (g.cursorwidth =
                  b.cursorfixedheight ||
                  Math.max(b.cursorminheight, g.cursorwidth)),
                (g.scrollvaluemax =
                  g.view.h -
                  g.cursorheight -
                  (b.railpadding.top + b.railpadding.bottom)),
                g.hasborderbox ||
                  (g.scrollvaluemax -=
                    g.cursor[0].offsetHeight - g.cursor[0].clientHeight),
                g.railh &&
                  ((g.railh.width = 0 < g.page.maxh ? g.rail.width : g.view.w),
                  (g.scrollvaluemaxw =
                    g.railh.width -
                    g.cursorwidth -
                    (b.railpadding.left + b.railpadding.right))),
                g.ispage || g.updateScrollBar(g.view),
                (g.scrollratio = {
                  x: g.page.maxw / g.scrollvaluemaxw,
                  y: g.page.maxh / g.scrollvaluemax,
                }),
                g.getScrollTop() > g.page.maxh
                  ? g.doScrollTop(g.page.maxh)
                  : ((g.scroll.y = (g.getScrollTop() / g.scrollratio.y) | 0),
                    (g.scroll.x = (g.getScrollLeft() / g.scrollratio.x) | 0),
                    g.cursoractive && g.noticeCursor()),
                g.scroll.y &&
                  0 === g.getScrollTop() &&
                  g.doScrollTo((g.scroll.y * g.scrollratio.y) | 0),
                g)
          );
        }),
        (this.resize = g.onResize);
      var c = 0;
      function d(i, o, s, e) {
        g._bind(
          i,
          o,
          function (e) {
            var t = {
              original: (e = e || P.event),
              target: e.target || e.srcElement,
              type: "wheel",
              deltaMode: "MozMousePixelScroll" == e.type ? 0 : 1,
              deltaX: 0,
              deltaZ: 0,
              preventDefault: function () {
                return (
                  e.preventDefault ? e.preventDefault() : (e.returnValue = !1),
                  !1
                );
              },
              stopImmediatePropagation: function () {
                e.stopImmediatePropagation
                  ? e.stopImmediatePropagation()
                  : (e.cancelBubble = !0);
              },
            };
            return (
              "mousewheel" == o
                ? (e.wheelDeltaX && (t.deltaX = -0.025 * e.wheelDeltaX),
                  e.wheelDeltaY && (t.deltaY = -0.025 * e.wheelDeltaY),
                  t.deltaY || t.deltaX || (t.deltaY = -0.025 * e.wheelDelta))
                : (t.deltaY = e.detail),
              s.call(i, t)
            );
          },
          e
        );
      }
      (this.onscreenresize = function (e) {
        clearTimeout(c);
        var t = !g.ispage && !g.haswrapper;
        t && g.hideRails(),
          (c = setTimeout(function () {
            g && (t && g.showRails(), g.resize()), (c = 0);
          }, 120));
      }),
        (this.lazyResize = function (e) {
          return (
            clearTimeout(c),
            (e = isNaN(e) ? 240 : e),
            (c = setTimeout(function () {
              g && g.resize(), (c = 0);
            }, e)),
            g
          );
        }),
        (this.jqbind = function (e, t, i) {
          g.events.push({ e: e, n: t, f: i, q: !0 }), z(e).on(t, i);
        });
      var h = !(this.mousewheel = function (e, t, i) {
        var o,
          e = "jquery" in e ? e[0] : e;
        "onwheel" in M.createElement("div")
          ? g._bind(e, "wheel", t, i || !1)
          : (d(
              e,
              (o = void 0 !== M.onmousewheel ? "mousewheel" : "DOMMouseScroll"),
              t,
              i || !1
            ),
            "DOMMouseScroll" == o && d(e, "MozMousePixelScroll", t, i || !1));
      });
      if (w.haseventlistener) {
        try {
          var u = Object.defineProperty({}, "passive", {
            get: function () {
              h = !0;
            },
          });
          P.addEventListener("test", null, u);
        } catch (e) {}
        (this.stopPropagation = function (e) {
          return e && (e = e.original || e).stopPropagation(), !1;
        }),
          (this.cancelEvent = function (e) {
            return (
              e.cancelable && e.preventDefault(),
              e.stopImmediatePropagation(),
              e.preventManipulation && e.preventManipulation(),
              !1
            );
          });
      } else
        (Event.prototype.preventDefault = function () {
          this.returnValue = !1;
        }),
          (Event.prototype.stopPropagation = function () {
            this.cancelBubble = !0;
          }),
          (P.constructor.prototype.addEventListener =
            M.constructor.prototype.addEventListener =
            Element.prototype.addEventListener =
              function (e, t, i) {
                this.attachEvent("on" + e, t);
              }),
          (P.constructor.prototype.removeEventListener =
            M.constructor.prototype.removeEventListener =
            Element.prototype.removeEventListener =
              function (e, t, i) {
                this.detachEvent("on" + e, t);
              }),
          (this.cancelEvent = function (e) {
            return (
              (e = e || P.event) &&
                ((e.cancelBubble = !0), (e.cancel = !0), (e.returnValue = !1)),
              !1
            );
          }),
          (this.stopPropagation = function (e) {
            return (e = e || P.event) && (e.cancelBubble = !0), !1;
          });
      (this.delegate = function (e, t, i, o, s) {
        var n = D[t] || !1;
        n ||
          ((n = {
            a: [],
            l: [],
            f: function (e) {
              for (var t = n.l, i = !1, o = t.length - 1; 0 <= o; o--)
                if (!1 === (i = t[o].call(e.target, e))) return !1;
              return i;
            },
          }),
          g.bind(e, t, n.f, o, s),
          (D[t] = n)),
          g.ispage
            ? ((n.a = [g.id].concat(n.a)), (n.l = [i].concat(n.l)))
            : (n.a.push(g.id), n.l.push(i));
      }),
        (this.undelegate = function (e, t, i, o, s) {
          var n = D[t] || !1;
          if (n && n.l)
            for (var a = 0, r = n.l.length; a < r; a++)
              n.a[a] === g.id &&
                (n.a.splice(a),
                n.l.splice(a),
                0 === n.a.length && (g._unbind(e, t, n.l.f), (D[t] = null)));
        }),
        (this.bind = function (e, t, i, o, s) {
          e = "jquery" in e ? e[0] : e;
          g._bind(e, t, i, o || !1, s || !1);
        }),
        (this._bind = function (e, t, i, o, s) {
          g.events.push({ e: e, n: t, f: i, b: o, q: !1 }),
            h &&
            (s ||
              e == window.document ||
              e == window.document.body ||
              e == window)
              ? e.addEventListener(t, i, { passive: !1, capture: o })
              : e.addEventListener(t, i, o || !1);
        }),
        (this._unbind = function (e, t, i, o) {
          D[t] ? g.undelegate(e, t, i, o) : e.removeEventListener(t, i, o);
        }),
        (this.unbindAll = function () {
          for (var e = 0; e < g.events.length; e++) {
            var t = g.events[e];
            t.q ? t.e.unbind(t.n, t.f) : g._unbind(t.e, t.n, t.f, t.b);
          }
        }),
        (this.showRails = function () {
          return g.showRail().showRailHr();
        }),
        (this.showRail = function () {
          return (
            0 === g.page.maxh ||
              (!g.ispage && "none" == g.win.css("display")) ||
              ((g.rail.visibility = !0), g.rail.css("display", "block")),
            g
          );
        }),
        (this.showRailHr = function () {
          return (
            g.railh &&
              0 !== g.page.maxw &&
              (g.ispage || "none" != g.win.css("display")) &&
              ((g.railh.visibility = !0), g.railh.css("display", "block")),
            g
          );
        }),
        (this.hideRails = function () {
          return g.hideRail().hideRailHr();
        }),
        (this.hideRail = function () {
          return (g.rail.visibility = !1), g.rail.css("display", "none"), g;
        }),
        (this.hideRailHr = function () {
          return (
            g.railh &&
              ((g.railh.visibility = !1), g.railh.css("display", "none")),
            g
          );
        }),
        (this.show = function () {
          return (g.hidden = !1), (g.railslocked = !1), g.showRails();
        }),
        (this.hide = function () {
          return (g.hidden = !0), (g.railslocked = !0), g.hideRails();
        }),
        (this.toggle = function () {
          return g.hidden ? g.show() : g.hide();
        }),
        (this.remove = function () {
          for (var e in (g.stop(),
          g.cursortimeout && clearTimeout(g.cursortimeout),
          g.delaylist))
            g.delaylist[e] && q(g.delaylist[e].h);
          g.doZoomOut(),
            g.unbindAll(),
            w.isie9 &&
              g.win[0].detachEvent("onpropertychange", g.onAttributeChange),
            !1 !== g.observer && g.observer.disconnect(),
            !1 !== g.observerremover && g.observerremover.disconnect(),
            !1 !== g.observerbody && g.observerbody.disconnect(),
            (g.events = null),
            g.cursor && g.cursor.remove(),
            g.cursorh && g.cursorh.remove(),
            g.rail && g.rail.remove(),
            g.railh && g.railh.remove(),
            g.zoom && g.zoom.remove();
          for (var t = 0; t < g.saved.css.length; t++) {
            var i = g.saved.css[t];
            i[0].css(i[1], void 0 === i[2] ? "" : i[2]);
          }
          (g.saved = !1), g.me.data("__nicescroll", "");
          var o,
            s = z.nicescroll;
          for (o in (s.each(function (e) {
            if (this && this.id === g.id) {
              delete s[e];
              for (var t = ++e; t < s.length; t++, e++) s[e] = s[t];
              s.length--, s.length && delete s[s.length];
            }
          }),
          g))
            (g[o] = null), delete g[o];
          g = null;
        }),
        (this.scrollstart = function (e) {
          return (this.onscrollstart = e), g;
        }),
        (this.scrollend = function (e) {
          return (this.onscrollend = e), g;
        }),
        (this.scrollcancel = function (e) {
          return (this.onscrollcancel = e), g;
        }),
        (this.zoomin = function (e) {
          return (this.onzoomin = e), g;
        }),
        (this.zoomout = function (e) {
          return (this.onzoomout = e), g;
        }),
        (this.isScrollable = function (e) {
          var t = e.target || e;
          if ("OPTION" == t.nodeName) return !0;
          for (
            ;
            t &&
            1 == t.nodeType &&
            t !== this.me[0] &&
            !/^BODY|HTML/.test(t.nodeName);

          ) {
            var i = z(t),
              i =
                i.css("overflowY") ||
                i.css("overflowX") ||
                i.css("overflow") ||
                "";
            if (/scroll|auto/.test(i)) return t.clientHeight != t.scrollHeight;
            t = t.parentNode || !1;
          }
          return !1;
        }),
        (this.getViewport = function (e) {
          for (
            var t = !(!e || !e.parentNode) && e.parentNode;
            t && 1 == t.nodeType && !/^BODY|HTML/.test(t.nodeName);

          ) {
            var i = z(t);
            if (/fixed|absolute/.test(i.css("position"))) return i;
            var o =
              i.css("overflowY") ||
              i.css("overflowX") ||
              i.css("overflow") ||
              "";
            if (/scroll|auto/.test(o) && t.clientHeight != t.scrollHeight)
              return i;
            if (0 < i.getNiceScroll().length) return i;
            t = t.parentNode || !1;
          }
          return !1;
        }),
        (this.triggerScrollStart = function (e, t, i, o, s) {
          g.onscrollstart &&
            ((e = {
              type: "scrollstart",
              current: { x: e, y: t },
              request: { x: i, y: o },
              end: { x: g.newscrollx, y: g.newscrolly },
              speed: s,
            }),
            g.onscrollstart.call(g, e));
        }),
        (this.triggerScrollEnd = function () {
          var e, t;
          g.onscrollend &&
            ((e = g.getScrollLeft()),
            (t = g.getScrollTop()),
            g.onscrollend.call(g, {
              type: "scrollend",
              current: { x: e, y: t },
              end: { x: e, y: t },
            }));
        });
      var p = 0,
        m = 0,
        f = 0,
        y = 1;
      function $(e, t, i, o) {
        g.scrollrunning ||
          ((g.newscrolly = g.getScrollTop()),
          (g.newscrollx = g.getScrollLeft()),
          (f = N()));
        var s = N() - f;
        if (
          ((f = N()),
          350 < s ? (y = 1) : (y += (2 - y) / 10),
          (t = (t * y) | 0),
          (e = (e * y) | 0))
        ) {
          if (o)
            if (e < 0) {
              if (g.getScrollLeft() >= g.page.maxw) return !0;
            } else if (g.getScrollLeft() <= 0) return !0;
          s = 0 < e ? 1 : -1;
          m !== s &&
            (g.scrollmom && g.scrollmom.stop(),
            (g.newscrollx = g.getScrollLeft()),
            (m = s)),
            (g.lastdeltax -= e);
        }
        if (t) {
          if (
            (function () {
              var e = g.getScrollTop();
              if (t < 0) {
                if (e >= g.page.maxh) return !0;
              } else if (e <= 0) return !0;
            })()
          ) {
            if (b.nativeparentscrolling && i && !g.ispage && !g.zoomactive)
              return !0;
            o = g.view.h >> 1;
            t =
              g.newscrolly < -o
                ? ((g.newscrolly = -o), -1)
                : g.newscrolly > g.page.maxh + o
                ? ((g.newscrolly = g.page.maxh + o), 1)
                : 0;
          }
          s = 0 < t ? 1 : -1;
          p !== s &&
            (g.scrollmom && g.scrollmom.stop(),
            (g.newscrolly = g.getScrollTop()),
            (p = s)),
            (g.lastdeltay -= t);
        }
        (t || e) &&
          g.synched("relativexy", function () {
            var e = g.lastdeltay + g.newscrolly,
              t = ((g.lastdeltay = 0), g.lastdeltax + g.newscrollx);
            (g.lastdeltax = 0), g.rail.drag || g.doScrollPos(t, e);
          });
      }
      var x,
        C = !1;
      function _(e, t, i) {
        var o, s;
        return (
          !(i || !C) ||
          (0 === e.deltaMode
            ? ((o = 0 | -(e.deltaX * (b.mousescrollstep / 54))),
              (s = 0 | -(e.deltaY * (b.mousescrollstep / 54))))
            : 1 === e.deltaMode &&
              ((o = ((-(e.deltaX * b.mousescrollstep) * 50) / 80) | 0),
              (s = ((-(e.deltaY * b.mousescrollstep) * 50) / 80) | 0)),
          t &&
            b.oneaxismousemode &&
            0 === o &&
            s &&
            ((o = s),
            (s = 0),
            i &&
              (o < 0
                ? g.getScrollLeft() >= g.page.maxw
                : g.getScrollLeft() <= 0) &&
              ((s = o), (o = 0))),
          $((o = g.isrtlmode ? -o : o), s, i, !0)
            ? void (i && (C = !0))
            : ((C = !1), e.stopImmediatePropagation(), e.preventDefault()))
        );
      }
      (this.onmousewheel = function (e) {
        if (g.wheelprevented || g.locked) return !1;
        if (g.railslocked) return g.debounced("checkunlock", g.resize, 250), !1;
        if (g.rail.drag) return g.cancelEvent(e);
        if (
          ("auto" === b.oneaxismousemode &&
            0 !== e.deltaX &&
            (b.oneaxismousemode = !1),
          b.oneaxismousemode && 0 === e.deltaX && !g.rail.scrollable)
        )
          return !g.railh || !g.railh.scrollable || g.onmousewheelhr(e);
        var t = N(),
          i = !1;
        if (
          (b.preservenativescrolling &&
            g.checkarea + 600 < t &&
            ((g.nativescrollingarea = g.isScrollable(e)), (i = !0)),
          (g.checkarea = t),
          g.nativescrollingarea)
        )
          return !0;
        t = _(e, !1, i);
        return t && (g.checkarea = 0), t;
      }),
        (this.onmousewheelhr = function (e) {
          if (!g.wheelprevented) {
            if (g.railslocked || !g.railh.scrollable) return !0;
            if (g.rail.drag) return g.cancelEvent(e);
            var t = N(),
              i = !1;
            return (
              b.preservenativescrolling &&
                g.checkarea + 600 < t &&
                ((g.nativescrollingarea = g.isScrollable(e)), (i = !0)),
              (g.checkarea = t),
              !!g.nativescrollingarea ||
                (g.railslocked ? g.cancelEvent(e) : _(e, !0, i))
            );
          }
        }),
        (this.stop = function () {
          return (
            g.cancelScroll(),
            g.scrollmon && g.scrollmon.stop(),
            (g.cursorfreezed = !1),
            (g.scroll.y = Math.round(g.getScrollTop() * (1 / g.scrollratio.y))),
            g.noticeCursor(),
            g
          );
        }),
        (this.getTransitionSpeed = function (e) {
          return (80 + (e / 72) * b.scrollspeed) | 0;
        }),
        b.smoothscroll
          ? g.ishwscroll && w.hastransition && b.usetransition && b.smoothscroll
            ? ((x = ""),
              (this.resetTransition = function () {
                (x = ""),
                  g.doc.css(w.prefixstyle + "transition-duration", "0ms");
              }),
              (this.prepareTransition = function (e, t) {
                (t = t ? e : g.getTransitionSpeed(e)), (e = t + "ms");
                return (
                  x !== e &&
                    ((x = e),
                    g.doc.css(w.prefixstyle + "transition-duration", e)),
                  t
                );
              }),
              (this.doScrollLeft = function (e, t) {
                var i = g.scrollrunning ? g.newscrolly : g.getScrollTop();
                g.doScrollPos(e, i, t);
              }),
              (this.doScrollTop = function (e, t) {
                var i = g.scrollrunning ? g.newscrollx : g.getScrollLeft();
                g.doScrollPos(i, e, t);
              }),
              (this.cursorupdate = {
                running: !1,
                start: function () {
                  var e,
                    t = this;
                  t.running ||
                    ((t.running = !0),
                    A(
                      (e = function () {
                        t.running && A(e),
                          g.showCursor(g.getScrollTop(), g.getScrollLeft()),
                          g.notifyScrollEvent(g.win[0]);
                      })
                    ));
                },
                stop: function () {
                  this.running = !1;
                },
              }),
              (this.doScrollPos = function (e, t, i) {
                var o = g.getScrollTop(),
                  s = g.getScrollLeft();
                if (
                  (((g.newscrolly - o) * (t - o) < 0 ||
                    (g.newscrollx - s) * (e - s) < 0) &&
                    g.cancelScroll(),
                  b.bouncescroll
                    ? (t < 0
                        ? (t = (t / 2) | 0)
                        : t > g.page.maxh &&
                          (t = (g.page.maxh + (t - g.page.maxh) / 2) | 0),
                      e < 0
                        ? (e = (e / 2) | 0)
                        : e > g.page.maxw &&
                          (e = (g.page.maxw + (e - g.page.maxw) / 2) | 0))
                    : (t < 0 ? (t = 0) : t > g.page.maxh && (t = g.page.maxh),
                      e < 0 ? (e = 0) : e > g.page.maxw && (e = g.page.maxw)),
                  g.scrollrunning && e == g.newscrollx && t == g.newscrolly)
                )
                  return !1;
                (g.newscrolly = t), (g.newscrollx = e);
                var o = g.getScrollTop(),
                  s = g.getScrollLeft(),
                  n = {},
                  n =
                    ((n.x = e - s),
                    (n.y = t - o),
                    0 | Math.sqrt(n.x * n.x + n.y * n.y)),
                  n = g.prepareTransition(n);
                g.scrollrunning ||
                  ((g.scrollrunning = !0),
                  g.triggerScrollStart(s, o, e, t, n),
                  g.cursorupdate.start()),
                  (g.scrollendtrapped = !0),
                  w.transitionend ||
                    (g.scrollendtrapped && clearTimeout(g.scrollendtrapped),
                    (g.scrollendtrapped = setTimeout(
                      g.onScrollTransitionEnd,
                      n
                    ))),
                  g.setScrollTop(g.newscrolly),
                  g.setScrollLeft(g.newscrollx);
              }),
              (this.cancelScroll = function () {
                if (!g.scrollendtrapped) return !0;
                var e = g.getScrollTop(),
                  t = g.getScrollLeft();
                return (
                  (g.scrollrunning = !1),
                  w.transitionend || clearTimeout(w.transitionend),
                  (g.scrollendtrapped = !1),
                  g.resetTransition(),
                  g.setScrollTop(e),
                  g.railh && g.setScrollLeft(t),
                  g.timerscroll &&
                    g.timerscroll.tm &&
                    clearInterval(g.timerscroll.tm),
                  (g.timerscroll = !1),
                  (g.cursorfreezed = !1),
                  g.cursorupdate.stop(),
                  g.showCursor(e, t),
                  g
                );
              }),
              (this.onScrollTransitionEnd = function () {
                if (g.scrollendtrapped) {
                  var e = g.getScrollTop(),
                    t = g.getScrollLeft();
                  if (
                    (e < 0 ? (e = 0) : e > g.page.maxh && (e = g.page.maxh),
                    t < 0 ? (t = 0) : t > g.page.maxw && (t = g.page.maxw),
                    e != g.newscrolly || t != g.newscrollx)
                  )
                    return g.doScrollPos(t, e, b.snapbackspeed);
                  g.scrollrunning && g.triggerScrollEnd(),
                    (g.scrollrunning = !1),
                    (g.scrollendtrapped = !1),
                    g.resetTransition(),
                    (g.timerscroll = !1),
                    g.setScrollTop(e),
                    g.railh && g.setScrollLeft(t),
                    g.cursorupdate.stop(),
                    g.noticeCursor(!1, e, t),
                    (g.cursorfreezed = !1);
                }
              }))
            : ((this.doScrollLeft = function (e, t) {
                var i = g.scrollrunning ? g.newscrolly : g.getScrollTop();
                g.doScrollPos(e, i, t);
              }),
              (this.doScrollTop = function (e, t) {
                var i = g.scrollrunning ? g.newscrollx : g.getScrollLeft();
                g.doScrollPos(i, e, t);
              }),
              (this.doScrollPos = function (e, t, i) {
                var o = g.getScrollTop(),
                  s = g.getScrollLeft(),
                  n =
                    (((g.newscrolly - o) * (t - o) < 0 ||
                      (g.newscrollx - s) * (e - s) < 0) &&
                      g.cancelScroll(),
                    !1);
                if (
                  ((g.bouncescroll && g.rail.visibility) ||
                    (t < 0
                      ? (n = !(t = 0))
                      : t > g.page.maxh && ((t = g.page.maxh), (n = !0))),
                  (g.bouncescroll && g.railh.visibility) ||
                    (e < 0
                      ? (n = !(e = 0))
                      : e > g.page.maxw && ((e = g.page.maxw), (n = !0))),
                  g.scrollrunning && g.newscrolly === t && g.newscrollx === e)
                )
                  return !0;
                (g.newscrolly = t),
                  (g.newscrollx = e),
                  (g.dst = {}),
                  (g.dst.x = e - s),
                  (g.dst.y = t - o),
                  (g.dst.px = s),
                  (g.dst.py = o);
                var a = 0 | Math.sqrt(g.dst.x * g.dst.x + g.dst.y * g.dst.y),
                  a = g.getTransitionSpeed(a),
                  n = ((g.bzscroll = {}), n ? 1 : 0.58),
                  r =
                    ((g.bzscroll.x = new l(s, g.newscrollx, a, 0, 0, n, 1)),
                    (g.bzscroll.y = new l(o, g.newscrolly, a, 0, 0, n, 1)),
                    N(),
                    function () {
                      var e;
                      g.scrollrunning &&
                        ((e = g.bzscroll.y.getPos()),
                        g.setScrollLeft(g.bzscroll.x.getNow()),
                        g.setScrollTop(g.bzscroll.y.getNow()),
                        e <= 1
                          ? (g.timer = A(r))
                          : ((g.scrollrunning = !1),
                            (g.timer = 0),
                            g.triggerScrollEnd()));
                    });
                g.scrollrunning ||
                  (g.triggerScrollStart(s, o, e, t, a),
                  (g.scrollrunning = !0),
                  (g.timer = A(r)));
              }),
              (this.cancelScroll = function () {
                return (
                  g.timer && q(g.timer),
                  (g.timer = 0),
                  (g.bzscroll = !1),
                  (g.scrollrunning = !1),
                  g
                );
              }))
          : ((this.doScrollLeft = function (e, t) {
              var i = g.getScrollTop();
              g.doScrollPos(e, i, t);
            }),
            (this.doScrollTop = function (e, t) {
              var i = g.getScrollLeft();
              g.doScrollPos(i, e, t);
            }),
            (this.doScrollPos = function (e, t, i) {
              var o = e > g.page.maxw ? g.page.maxw : e,
                s = (o < 0 && (o = 0), t > g.page.maxh ? g.page.maxh : t);
              s < 0 && (s = 0),
                g.synched("scroll", function () {
                  g.setScrollTop(s), g.setScrollLeft(o);
                });
            }),
            (this.cancelScroll = function () {})),
        (this.doScrollBy = function (e, t) {
          $(0, e);
        }),
        (this.doScrollLeftBy = function (e, t) {
          $(e, 0);
        }),
        (this.doScrollTo = function (e, t) {
          t = t ? Math.round(e * g.scrollratio.y) : e;
          t < 0 ? (t = 0) : t > g.page.maxh && (t = g.page.maxh),
            (g.cursorfreezed = !1),
            g.doScrollTop(e);
        }),
        (this.checkContentSize = function () {
          var e = g.getContentSize();
          (e.h == g.page.h && e.w == g.page.w) || g.resize(!1, e);
        }),
        (g.onscroll = function (e) {
          g.rail.drag ||
            g.cursorfreezed ||
            g.synched("scroll", function () {
              (g.scroll.y = Math.round(g.getScrollTop() / g.scrollratio.y)),
                g.railh &&
                  (g.scroll.x = Math.round(
                    g.getScrollLeft() / g.scrollratio.x
                  )),
                g.noticeCursor();
            });
        }),
        g.bind(g.docscroll, "scroll", g.onscroll),
        (this.doZoomIn = function (e) {
          if (!g.zoomactive) {
            (g.zoomactive = !0), (g.zoomrestore = { style: {} });
            var t,
              i = [
                "position",
                "top",
                "left",
                "zIndex",
                "backgroundColor",
                "marginTop",
                "marginBottom",
                "marginLeft",
                "marginRight",
              ],
              o = g.win[0].style;
            for (t in i) {
              var s = i[t];
              g.zoomrestore.style[s] = void 0 !== o[s] ? o[s] : "";
            }
            (g.zoomrestore.style.width = g.win.css("width")),
              (g.zoomrestore.style.height = g.win.css("height")),
              (g.zoomrestore.padding = {
                w: g.win.outerWidth() - g.win.width(),
                h: g.win.outerHeight() - g.win.height(),
              }),
              w.isios4 &&
                ((g.zoomrestore.scrollTop = L.scrollTop()), L.scrollTop(0)),
              g.win.css({
                position: w.isios4 ? "absolute" : "fixed",
                top: 0,
                left: 0,
                zIndex: E + 100,
                margin: 0,
              });
            var n = g.win.css("backgroundColor");
            return (
              ("" !== n &&
                !/transparent|rgba\(0, 0, 0, 0\)|rgba\(0,0,0,0\)/.test(n)) ||
                g.win.css("backgroundColor", "#fff"),
              g.rail.css({ zIndex: E + 101 }),
              g.zoom.css({ zIndex: E + 102 }),
              g.zoom.css("backgroundPosition", "0 -18px"),
              g.resizeZoom(),
              g.onzoomin && g.onzoomin.call(g),
              g.cancelEvent(e)
            );
          }
        }),
        (this.doZoomOut = function (e) {
          if (g.zoomactive)
            return (
              (g.zoomactive = !1),
              g.win.css("margin", ""),
              g.win.css(g.zoomrestore.style),
              w.isios4 && L.scrollTop(g.zoomrestore.scrollTop),
              g.rail.css({ "z-index": g.zindex }),
              g.zoom.css({ "z-index": g.zindex }),
              (g.zoomrestore = !1),
              g.zoom.css("backgroundPosition", "0 0"),
              g.onResize(),
              g.onzoomout && g.onzoomout.call(g),
              g.cancelEvent(e)
            );
        }),
        (this.doZoom = function (e) {
          return g.zoomactive ? g.doZoomOut(e) : g.doZoomIn(e);
        }),
        (this.resizeZoom = function () {
          var e;
          g.zoomactive &&
            ((e = g.getScrollTop()),
            g.win.css({
              width: L.width() - g.zoomrestore.padding.w + "px",
              height: L.height() - g.zoomrestore.padding.h + "px",
            }),
            g.onResize(),
            g.setScrollTop(Math.min(g.page.maxh, e)));
        }),
        this.init(),
        z.nicescroll.push(this);
    }
    function I(e) {
      var d = this;
      (this.nc = e),
        (this.lastx = 0),
        (this.lasty = 0),
        (this.speedx = 0),
        (this.speedy = 0),
        (this.lasttime = 0),
        (this.steptime = 0),
        (this.snapx = !1),
        (this.snapy = !1),
        (this.demulx = 0),
        (this.demuly = 0),
        (this.lastscrollx = -1),
        (this.lastscrolly = -1),
        (this.chkx = 0),
        (this.chky = 0),
        (this.timer = 0),
        (this.reset = function (e, t) {
          d.stop(),
            (d.steptime = 0),
            (d.lasttime = N()),
            (d.speedx = 0),
            (d.speedy = 0),
            (d.lastx = e),
            (d.lasty = t),
            (d.lastscrollx = -1),
            (d.lastscrolly = -1);
        }),
        (this.update = function (e, t) {
          var i = N(),
            i = ((d.steptime = i - d.lasttime), (d.lasttime = i), t - d.lasty),
            o = e - d.lastx,
            s = d.nc.getScrollTop() + i,
            n = d.nc.getScrollLeft() + o;
          (d.snapx = n < 0 || n > d.nc.page.maxw),
            (d.snapy = s < 0 || s > d.nc.page.maxh),
            (d.speedx = o),
            (d.speedy = i),
            (d.lastx = e),
            (d.lasty = t);
        }),
        (this.stop = function () {
          d.nc.unsynched("domomentum2d"),
            d.timer && clearTimeout(d.timer),
            (d.timer = 0),
            (d.lastscrollx = -1),
            (d.lastscrolly = -1);
        }),
        (this.doSnapy = function (e, t) {
          var i = !1;
          t < 0
            ? (i = !(t = 0))
            : t > d.nc.page.maxh && ((t = d.nc.page.maxh), (i = !0)),
            e < 0
              ? (i = !(e = 0))
              : e > d.nc.page.maxw && ((e = d.nc.page.maxw), (i = !0)),
            i
              ? d.nc.doScrollPos(e, t, d.nc.opt.snapbackspeed)
              : d.nc.triggerScrollEnd();
        }),
        (this.doMomentum = function (e) {
          var t,
            i,
            o,
            s,
            n = N(),
            e = e ? n + e : d.lasttime,
            a = d.nc.getScrollLeft(),
            r = d.nc.getScrollTop(),
            l = d.nc.page.maxh,
            c = d.nc.page.maxw,
            e =
              ((d.speedx = 0 < c ? Math.min(60, d.speedx) : 0),
              (d.speedy = 0 < l ? Math.min(60, d.speedy) : 0),
              e && n - e <= 60),
            r =
              ((r < 0 || l < r || a < 0 || c < a) && (e = !1),
              !(!d.speedy || !e) && d.speedy),
            a = !(!d.speedx || !e) && d.speedx;
          r || a
            ? (50 < (t = Math.max(16, d.steptime)) &&
                ((e = t / 50), (d.speedx *= e), (d.speedy *= e), (t = 50)),
              (d.demulxy = 0),
              (d.lastscrollx = d.nc.getScrollLeft()),
              (d.chkx = d.lastscrollx),
              (d.lastscrolly = d.nc.getScrollTop()),
              (d.chky = d.lastscrolly),
              (i = d.lastscrollx),
              (o = d.lastscrolly),
              (s = function () {
                var e = 600 < N() - n ? 0.04 : 0.02;
                d.speedx &&
                  ((i = Math.floor(d.lastscrollx - d.speedx * (1 - d.demulxy))),
                  ((d.lastscrollx = i) < 0 || c < i) && (e = 0.1)),
                  d.speedy &&
                    ((o = Math.floor(
                      d.lastscrolly - d.speedy * (1 - d.demulxy)
                    )),
                    ((d.lastscrolly = o) < 0 || l < o) && (e = 0.1)),
                  (d.demulxy = Math.min(1, d.demulxy + e)),
                  d.nc.synched("domomentum2d", function () {
                    d.speedx &&
                      (d.nc.getScrollLeft(),
                      (d.chkx = i),
                      d.nc.setScrollLeft(i)),
                      d.speedy &&
                        (d.nc.getScrollTop(),
                        (d.chky = o),
                        d.nc.setScrollTop(o)),
                      d.timer || (d.nc.hideCursor(), d.doSnapy(i, o));
                  }),
                  d.demulxy < 1
                    ? (d.timer = setTimeout(s, t))
                    : (d.stop(), d.nc.hideCursor(), d.doSnapy(i, o));
              })())
            : d.doSnapy(d.nc.getScrollLeft(), d.nc.getScrollTop());
        });
    }
    function t(e) {
      var t = this;
      if (
        ((this.length = 0),
        (this.name = "nicescrollarray"),
        (this.each = function (e) {
          return z.each(t, e), t;
        }),
        (this.push = function (e) {
          (t[t.length] = e), t.length++;
        }),
        (this.eq = function (e) {
          return t[e];
        }),
        e)
      )
        for (var i = 0; i < e.length; i++) {
          var o = z.data(e[i], "__nicescroll") || !1;
          o && ((this[this.length] = o), this.length++);
        }
      return this;
    }
    var n,
      i,
      o,
      A =
        P.requestAnimationFrame ||
        P.webkitRequestAnimationFrame ||
        P.mozRequestAnimationFrame ||
        !1,
      q =
        P.cancelAnimationFrame ||
        P.webkitCancelAnimationFrame ||
        P.mozCancelAnimationFrame ||
        !1,
      F =
        (A
          ? P.cancelAnimationFrame || (q = function (e) {})
          : ((n = 0),
            (A = function (e, t) {
              var i = new Date().getTime(),
                o = Math.max(0, 16 - (i - n)),
                s = P.setTimeout(function () {
                  e(i + o);
                }, o);
              return (n = i + o), s;
            }),
            (q = function (e) {
              P.clearTimeout(e);
            })),
        P.MutationObserver || P.WebKitMutationObserver || !1),
      N =
        Date.now ||
        function () {
          return new Date().getTime();
        },
      j = {
        zindex: "auto",
        cursoropacitymin: 1,
        cursoropacitymax: 1,
        cursorcolor: "",
        cursorwidth: "3px",
        cursorborder: "none",
        cursorborderradius: "6px",
        scrollspeed: 80,
        mousescrollstep: 60,
        touchbehavior: !1,
        emulatetouch: !1,
        hwacceleration: !0,
        usetransition: !0,
        boxzoom: !1,
        dblclickzoom: !0,
        gesturezoom: !0,
        grabcursorenabled: !0,
        autohidemode: !0,
        background: "",
        iframeautoresize: !0,
        cursorminheight: 60,
        preservenativescrolling: !0,
        railoffset: !1,
        railhoffset: !1,
        bouncescroll: !0,
        spacebarenabled: !0,
        railpadding: { top: 0, right: 0, left: 0, bottom: 0 },
        disableoutline: !0,
        horizrailenabled: !0,
        railalign: "right",
        railvalign: "bottom",
        enabletranslate3d: !0,
        enablemousewheel: !0,
        enablekeyboard: !0,
        smoothscroll: !0,
        sensitiverail: !0,
        enablemouselockapi: !0,
        cursorfixedheight: !1,
        directionlockdeadzone: 6,
        hidecursordelay: 400,
        nativeparentscrolling: !0,
        enablescrollonselection: !0,
        overflowx: !0,
        overflowy: !0,
        cursordragspeed: 0.3,
        rtlmode: "auto",
        cursordragontouch: !1,
        oneaxismousemode: "auto",
        scriptpath:
          ((i =
            M.currentScript ||
            (!!(i = M.getElementsByTagName("script")).length &&
              i[i.length - 1])),
          0 < (o = i ? i.src.split("?")[0] : "").split("/").length
            ? o.split("/").slice(0, -1).join("/") + "/"
            : ""),
        preventmultitouchscrolling: !0,
        disablemutationobserver: !1,
        enableobserver: !0,
        scrollbarid: !1,
      },
      s = !1,
      r = e.fn.scrollTop,
      l =
        ((e.cssHooks.pageYOffset = {
          get: function (e, t, i) {
            var o = z.data(e, "__nicescroll") || !1;
            return o && o.ishwscroll ? o.getScrollTop() : r.call(e);
          },
          set: function (e, t) {
            var i = z.data(e, "__nicescroll") || !1;
            return (
              i && i.ishwscroll ? i.setScrollTop(parseInt(t)) : r.call(e, t),
              this
            );
          },
        }),
        (e.fn.scrollTop = function (t) {
          var e;
          return void 0 === t
            ? (e = (this[0] && z.data(this[0], "__nicescroll")) || !1) &&
              e.ishwscroll
              ? e.getScrollTop()
              : r.call(this)
            : this.each(function () {
                var e = z.data(this, "__nicescroll") || !1;
                e && e.ishwscroll
                  ? e.setScrollTop(parseInt(t))
                  : r.call(z(this), t);
              });
        }),
        e.fn.scrollLeft);
    (z.cssHooks.pageXOffset = {
      get: function (e, t, i) {
        var o = z.data(e, "__nicescroll") || !1;
        return o && o.ishwscroll ? o.getScrollLeft() : l.call(e);
      },
      set: function (e, t) {
        var i = z.data(e, "__nicescroll") || !1;
        return (
          i && i.ishwscroll ? i.setScrollLeft(parseInt(t)) : l.call(e, t), this
        );
      },
    }),
      (e.fn.scrollLeft = function (t) {
        var e;
        return void 0 === t
          ? (e = (this[0] && z.data(this[0], "__nicescroll")) || !1) &&
            e.ishwscroll
            ? e.getScrollLeft()
            : l.call(this)
          : this.each(function () {
              var e = z.data(this, "__nicescroll") || !1;
              e && e.ishwscroll
                ? e.setScrollLeft(parseInt(t))
                : l.call(z(this), t);
            });
      });
    for (
      var c = t.prototype,
        d = [
          "show",
          "hide",
          "toggle",
          "onResize",
          "resize",
          "remove",
          "stop",
          "doScrollPos",
        ],
        h = function (e, t) {
          e[t] = function () {
            var e = arguments;
            return this.each(function () {
              this[t].apply(this, e);
            });
          };
        },
        u = 0,
        p = d.length;
      u < p;
      u++
    )
      h(c, d[u]);
    (e.fn.getNiceScroll = function (e) {
      return void 0 === e
        ? new t(this)
        : (this[e] && z.data(this[e], "__nicescroll")) || !1;
    }),
      ((e.expr.pseudos || e.expr[":"]).nicescroll = function (e) {
        return void 0 !== z.data(e, "__nicescroll");
      }),
      (z.fn.niceScroll = function (o, s) {
        void 0 !== s ||
          "object" != typeof o ||
          "jquery" in o ||
          ((s = o), (o = !1));
        var n = new t();
        return (
          this.each(function () {
            var e = z(this),
              t = z.extend({}, s);
            o &&
              ((i = z(o)), (t.doc = 1 < i.length ? z(o, e) : i), (t.win = e));
            "doc" in t && !("win" in t) && (t.win = e);
            var i = e.data("__nicescroll") || !1;
            i ||
              ((t.doc = t.doc || e),
              (i = new a(t, e)),
              e.data("__nicescroll", i)),
              n.push(i);
          }),
          1 === n.length ? n[0] : n
        );
      }),
      (P.NiceScroll = {
        getjQuery: function () {
          return e;
        },
      }),
      z.nicescroll || ((z.nicescroll = new t()), (z.nicescroll.options = j));
  }),
  !(function (l, i, o, n) {
    function c(e, t) {
      (this.settings = null),
        (this.options = l.extend({}, c.Defaults, t)),
        (this.$element = l(e)),
        (this._handlers = {}),
        (this._plugins = {}),
        (this._supress = {}),
        (this._current = null),
        (this._speed = null),
        (this._coordinates = []),
        (this._breakpoint = null),
        (this._width = null),
        (this._items = []),
        (this._clones = []),
        (this._mergers = []),
        (this._widths = []),
        (this._invalidated = {}),
        (this._pipe = []),
        (this._drag = {
          time: null,
          target: null,
          pointer: null,
          stage: { start: null, current: null },
          direction: null,
        }),
        (this._states = {
          current: {},
          tags: {
            initializing: ["busy"],
            animating: ["busy"],
            dragging: ["interacting"],
          },
        }),
        l.each(
          ["onResize", "onThrottledResize"],
          l.proxy(function (e, t) {
            this._handlers[t] = l.proxy(this[t], this);
          }, this)
        ),
        l.each(
          c.Plugins,
          l.proxy(function (e, t) {
            this._plugins[e.charAt(0).toLowerCase() + e.slice(1)] = new t(this);
          }, this)
        ),
        l.each(
          c.Workers,
          l.proxy(function (e, t) {
            this._pipe.push({ filter: t.filter, run: l.proxy(t.run, this) });
          }, this)
        ),
        this.setup(),
        this.initialize();
    }
    (c.Defaults = {
      items: 5,
      loop: !1,
      center: !1,
      rewind: !1,
      mouseDrag: !0,
      touchDrag: !0,
      pullDrag: !0,
      freeDrag: !1,
      margin: 0,
      stagePadding: 0,
      merge: !1,
      mergeFit: !0,
      autoWidth: !1,
      startPosition: 0,
      rtl: !1,
      smartSpeed: 250,
      fluidSpeed: !1,
      dragEndSpeed: !1,
      responsive: {},
      responsiveRefreshRate: 200,
      responsiveBaseElement: i,
      fallbackEasing: "swing",
      info: !1,
      nestedItemSelector: !1,
      itemElement: "div",
      stageElement: "div",
      refreshClass: "slide-refresh",
      loadedClass: "slide-slidebox",
      loadingClass: "slide-loading",
      rtlClass: "slide-rtl",
      responsiveClass: "slide-responsive",
      dragClass: "slide-drag",
      itemClass: "slide-item",
      stageClass: "slide-wrapper",
      stageOuterClass: "slide-wrapper-outer",
      grabClass: "grabbing",
    }),
      (c.Width = { Default: "default", Inner: "inner", Outer: "outer" }),
      (c.Type = { Event: "event", State: "state" }),
      (c.Plugins = {}),
      (c.Workers = [
        {
          filter: ["width", "settings"],
          run: function () {
            this._width = this.$element.width();
          },
        },
        {
          filter: ["width", "items", "settings"],
          run: function (e) {
            e.current =
              this._items && this._items[this.relative(this._current)];
          },
        },
        {
          filter: ["items", "settings"],
          run: function () {
            this.$stage.children(".cloned").remove();
          },
        },
        {
          filter: ["width", "items", "settings"],
          run: function (e) {
            var t = this.settings.margin || "",
              i = !this.settings.autoWidth,
              o = this.settings.rtl,
              o = {
                width: "auto",
                "margin-left": o ? t : "",
                "margin-right": o ? "" : t,
              };
            i || this.$stage.children().css(o), (e.css = o);
          },
        },
        {
          filter: ["width", "items", "settings"],
          run: function (e) {
            var t =
                (this.width() / this.settings.items).toFixed(3) -
                this.settings.margin,
              i = null,
              o = this._items.length,
              s = !this.settings.autoWidth,
              n = [];
            for (e.items = { merge: !1, width: t }; o--; )
              (i = this._mergers[o]),
                (i =
                  (this.settings.mergeFit &&
                    Math.min(i, this.settings.items)) ||
                  i),
                (e.items.merge = 1 < i || e.items.merge),
                (n[o] = s ? t * i : this._items[o].width());
            this._widths = n;
          },
        },
        {
          filter: ["items", "settings"],
          run: function () {
            var e = [],
              t = this._items,
              i = this.settings,
              o = Math.max(2 * i.items, 4),
              s = 2 * Math.ceil(t.length / 2),
              n = i.loop && t.length ? (i.rewind ? o : Math.max(o, s)) : 0,
              a = "",
              r = "";
            for (n /= 2; n--; )
              e.push(this.normalize(e.length / 2, !0)),
                (a += t[e[e.length - 1]][0].outerHTML),
                e.push(this.normalize(t.length - 1 - (e.length - 1) / 2, !0)),
                (r = t[e[e.length - 1]][0].outerHTML + r);
            (this._clones = e),
              l(a).addClass("cloned").appendTo(this.$stage),
              l(r).addClass("cloned").prependTo(this.$stage);
          },
        },
        {
          filter: ["width", "items", "settings"],
          run: function () {
            for (
              var e,
                t,
                i = this.settings.rtl ? 1 : -1,
                o = this._clones.length + this._items.length,
                s = -1,
                n = [];
              ++s < o;

            )
              (e = n[s - 1] || 0),
                (t = this._widths[this.relative(s)] + this.settings.margin),
                n.push(e + t * i);
            this._coordinates = n;
          },
        },
        {
          filter: ["width", "items", "settings"],
          run: function () {
            var e = this.settings.stagePadding,
              t = this._coordinates,
              t = {
                width: Math.ceil(Math.abs(t[t.length - 1])) + 2 * e,
                "padding-left": e || "",
                "padding-right": e || "",
              };
            this.$stage.css(t);
          },
        },
        {
          filter: ["width", "items", "settings"],
          run: function (e) {
            var t = this._coordinates.length,
              i = !this.settings.autoWidth,
              o = this.$stage.children();
            if (i && e.items.merge)
              for (; t--; )
                (e.css.width = this._widths[this.relative(t)]),
                  o.eq(t).css(e.css);
            else i && ((e.css.width = e.items.width), o.css(e.css));
          },
        },
        {
          filter: ["items"],
          run: function () {
            this._coordinates.length < 1 && this.$stage.removeAttr("style");
          },
        },
        {
          filter: ["width", "items", "settings"],
          run: function (e) {
            (e.current = e.current
              ? this.$stage.children().index(e.current)
              : 0),
              (e.current = Math.max(
                this.minimum(),
                Math.min(this.maximum(), e.current)
              )),
              this.reset(e.current);
          },
        },
        {
          filter: ["position"],
          run: function () {
            this.animate(this.coordinates(this._current));
          },
        },
        {
          filter: ["width", "position", "items", "settings"],
          run: function () {
            for (
              var e,
                t,
                i = this.settings.rtl ? 1 : -1,
                o = 2 * this.settings.stagePadding,
                s = this.coordinates(this.current()) + o,
                n = s + this.width() * i,
                a = [],
                r = 0,
                l = this._coordinates.length;
              r < l;
              r++
            )
              (e = this._coordinates[r - 1] || 0),
                (t = Math.abs(this._coordinates[r]) + o * i),
                ((this.op(e, "<=", s) && this.op(e, ">", n)) ||
                  (this.op(t, "<", s) && this.op(t, ">", n))) &&
                  a.push(r);
            this.$stage.children(".active").removeClass("active"),
              this.$stage
                .children(":eq(" + a.join("), :eq(") + ")")
                .addClass("active"),
              this.settings.center &&
                (this.$stage.children(".center").removeClass("center"),
                this.$stage.children().eq(this.current()).addClass("center"));
          },
        },
      ]),
      (c.prototype.initialize = function () {
        var e, t;
        this.enter("initializing"),
          this.trigger("initialize"),
          this.$element.toggleClass(this.settings.rtlClass, this.settings.rtl),
          this.settings.autoWidth &&
            !this.is("pre-loading") &&
            ((e = this.$element.find("img")),
            (t = this.settings.nestedItemSelector
              ? "." + this.settings.nestedItemSelector
              : n),
            (t = this.$element.children(t).width()),
            e.length && t <= 0 && this.preloadAutoWidthImages(e)),
          this.$element.addClass(this.options.loadingClass),
          (this.$stage = l(
            "<" +
              this.settings.stageElement +
              ' class="' +
              this.settings.stageClass +
              '"/>'
          ).wrap('<div class="' + this.settings.stageOuterClass + '"/>')),
          this.$element.append(this.$stage.parent()),
          this.replace(this.$element.children().not(this.$stage.parent())),
          this.$element.is(":visible")
            ? this.refresh()
            : this.invalidate("width"),
          this.$element
            .removeClass(this.options.loadingClass)
            .addClass(this.options.loadedClass),
          this.registerEventHandlers(),
          this.leave("initializing"),
          this.trigger("initialized");
      }),
      (c.prototype.setup = function () {
        var t = this.viewport(),
          e = this.options.responsive,
          i = -1,
          o = null;
        e
          ? (l.each(e, function (e) {
              e <= t && i < e && (i = Number(e));
            }),
            delete (o = l.extend({}, this.options, e[i])).responsive,
            o.responsiveClass &&
              this.$element.attr(
                "class",
                this.$element
                  .attr("class")
                  .replace(
                    new RegExp(
                      "(" + this.options.responsiveClass + "-)\\S+\\s",
                      "g"
                    ),
                    "$1" + i
                  )
              ))
          : (o = l.extend({}, this.options)),
          (null !== this.settings && this._breakpoint === i) ||
            (this.trigger("change", {
              property: { name: "settings", value: o },
            }),
            (this._breakpoint = i),
            (this.settings = o),
            this.invalidate("settings"),
            this.trigger("changed", {
              property: { name: "settings", value: this.settings },
            }));
      }),
      (c.prototype.optionsLogic = function () {
        this.settings.autoWidth &&
          ((this.settings.stagePadding = !1), (this.settings.merge = !1));
      }),
      (c.prototype.prepare = function (e) {
        var t = this.trigger("prepare", { content: e });
        return (
          t.data ||
            (t.data = l("<" + this.settings.itemElement + "/>")
              .addClass(this.options.itemClass)
              .append(e)),
          this.trigger("prepared", { content: t.data }),
          t.data
        );
      }),
      (c.prototype.update = function () {
        for (
          var e = 0,
            t = this._pipe.length,
            i = l.proxy(function (e) {
              return this[e];
            }, this._invalidated),
            o = {};
          e < t;

        )
          (this._invalidated.all ||
            0 < l.grep(this._pipe[e].filter, i).length) &&
            this._pipe[e].run(o),
            e++;
        (this._invalidated = {}), this.is("valid") || this.enter("valid");
      }),
      (c.prototype.width = function (e) {
        switch ((e = e || c.Width.Default)) {
          case c.Width.Inner:
          case c.Width.Outer:
            return this._width;
          default:
            return (
              this._width -
              2 * this.settings.stagePadding +
              this.settings.margin
            );
        }
      }),
      (c.prototype.refresh = function () {
        this.enter("refreshing"),
          this.trigger("refresh"),
          this.setup(),
          this.optionsLogic(),
          this.$element.addClass(this.options.refreshClass),
          this.update(),
          this.$element.removeClass(this.options.refreshClass),
          this.leave("refreshing"),
          this.trigger("refreshed");
      }),
      (c.prototype.onThrottledResize = function () {
        i.clearTimeout(this.resizeTimer),
          (this.resizeTimer = i.setTimeout(
            this._handlers.onResize,
            this.settings.responsiveRefreshRate
          ));
      }),
      (c.prototype.onResize = function () {
        return (
          !!this._items.length &&
          this._width !== this.$element.width() &&
          !!this.$element.is(":visible") &&
          (this.enter("resizing"),
          this.trigger("resize").isDefaultPrevented()
            ? (this.leave("resizing"), !1)
            : (this.invalidate("width"),
              this.refresh(),
              this.leave("resizing"),
              void this.trigger("resized")))
        );
      }),
      (c.prototype.registerEventHandlers = function () {
        l.support.transition &&
          this.$stage.on(
            l.support.transition.end + ".btq.core",
            l.proxy(this.onTransitionEnd, this)
          ),
          !1 !== this.settings.responsive &&
            this.on(i, "resize", this._handlers.onThrottledResize),
          this.settings.mouseDrag &&
            (this.$element.addClass(this.options.dragClass),
            this.$stage.on(
              "mousedown.btq.core",
              l.proxy(this.onDragStart, this)
            ),
            this.$stage.on(
              "dragstart.btq.core selectstart.btq.core",
              function () {
                return !1;
              }
            )),
          this.settings.touchDrag &&
            (this.$stage.on(
              "touchstart.btq.core",
              l.proxy(this.onDragStart, this)
            ),
            this.$stage.on(
              "touchcancel.btq.core",
              l.proxy(this.onDragEnd, this)
            ));
      }),
      (c.prototype.onDragStart = function (e) {
        var t = null;
        3 !== e.which &&
          ((t = l.support.transform
            ? {
                x: (t = this.$stage
                  .css("transform")
                  .replace(/.*\(|\)| /g, "")
                  .split(","))[16 === t.length ? 12 : 4],
                y: t[16 === t.length ? 13 : 5],
              }
            : ((t = this.$stage.position()),
              {
                x: this.settings.rtl
                  ? t.left +
                    this.$stage.width() -
                    this.width() +
                    this.settings.margin
                  : t.left,
                y: t.top,
              })),
          this.is("animating") &&
            (l.support.transform ? this.animate(t.x) : this.$stage.stop(),
            this.invalidate("position")),
          this.$element.toggleClass(
            this.options.grabClass,
            "mousedown" === e.type
          ),
          this.speed(0),
          (this._drag.time = new Date().getTime()),
          (this._drag.target = l(e.target)),
          (this._drag.stage.start = t),
          (this._drag.stage.current = t),
          (this._drag.pointer = this.pointer(e)),
          l(o).on(
            "mouseup.btq.core touchend.btq.core",
            l.proxy(this.onDragEnd, this)
          ),
          l(o).one(
            "mousemove.btq.core touchmove.btq.core",
            l.proxy(function (e) {
              var t = this.difference(this._drag.pointer, this.pointer(e));
              l(o).on(
                "mousemove.btq.core touchmove.btq.core",
                l.proxy(this.onDragMove, this)
              ),
                (Math.abs(t.x) < Math.abs(t.y) && this.is("valid")) ||
                  (e.preventDefault(),
                  this.enter("dragging"),
                  this.trigger("drag"));
            }, this)
          ));
      }),
      (c.prototype.onDragMove = function (e) {
        var t = null,
          i = null,
          o = this.difference(this._drag.pointer, this.pointer(e)),
          s = this.difference(this._drag.stage.start, o);
        this.is("dragging") &&
          (e.preventDefault(),
          this.settings.loop
            ? ((t = this.coordinates(this.minimum())),
              (i = this.coordinates(this.maximum() + 1) - t),
              (s.x = ((((s.x - t) % i) + i) % i) + t))
            : ((t = this.settings.rtl
                ? this.coordinates(this.maximum())
                : this.coordinates(this.minimum())),
              (i = this.settings.rtl
                ? this.coordinates(this.minimum())
                : this.coordinates(this.maximum())),
              (e = this.settings.pullDrag ? (-1 * o.x) / 5 : 0),
              (s.x = Math.max(Math.min(s.x, t + e), i + e))),
          (this._drag.stage.current = s),
          this.animate(s.x));
      }),
      (c.prototype.onDragEnd = function (e) {
        var e = this.difference(this._drag.pointer, this.pointer(e)),
          t = this._drag.stage.current,
          i = (0 < e.x) ^ this.settings.rtl ? "left" : "right";
        l(o).off(".btq.core"),
          this.$element.removeClass(this.options.grabClass),
          ((0 !== e.x && this.is("dragging")) || !this.is("valid")) &&
            (this.speed(this.settings.dragEndSpeed || this.settings.smartSpeed),
            this.current(
              this.closest(t.x, 0 !== e.x ? i : this._drag.direction)
            ),
            this.invalidate("position"),
            this.update(),
            (this._drag.direction = i),
            (3 < Math.abs(e.x) ||
              300 < new Date().getTime() - this._drag.time) &&
              this._drag.target.one("click.btq.core", function () {
                return !1;
              })),
          this.is("dragging") &&
            (this.leave("dragging"), this.trigger("dragged"));
      }),
      (c.prototype.closest = function (i, o) {
        var s = -1,
          n = this.width(),
          a = this.coordinates();
        return (
          this.settings.freeDrag ||
            l.each(
              a,
              l.proxy(function (e, t) {
                return (
                  "left" === o && t - 30 < i && i < t + 30
                    ? (s = e)
                    : "right" === o && t - n - 30 < i && i < t - n + 30
                    ? (s = e + 1)
                    : this.op(i, "<", t) &&
                      this.op(i, ">", a[e + 1] || t - n) &&
                      (s = "left" === o ? e + 1 : e),
                  -1 === s
                );
              }, this)
            ),
          this.settings.loop ||
            (this.op(i, ">", a[this.minimum()])
              ? (s = i = this.minimum())
              : this.op(i, "<", a[this.maximum()]) && (s = i = this.maximum())),
          s
        );
      }),
      (c.prototype.animate = function (e) {
        var t = 0 < this.speed();
        this.is("animating") && this.onTransitionEnd(),
          t && (this.enter("animating"), this.trigger("translate")),
          l.support.transform3d && l.support.transition
            ? this.$stage.css({
                transform: "translate3d(" + e + "px,0px,0px)",
                transition: this.speed() / 1e3 + "s",
              })
            : t
            ? this.$stage.animate(
                { left: e + "px" },
                this.speed(),
                this.settings.fallbackEasing,
                l.proxy(this.onTransitionEnd, this)
              )
            : this.$stage.css({ left: e + "px" });
      }),
      (c.prototype.is = function (e) {
        return this._states.current[e] && 0 < this._states.current[e];
      }),
      (c.prototype.current = function (e) {
        return e === n
          ? this._current
          : 0 === this._items.length
          ? n
          : ((e = this.normalize(e)),
            this._current !== e &&
              ((t = this.trigger("change", {
                property: { name: "position", value: e },
              })).data !== n && (e = this.normalize(t.data)),
              (this._current = e),
              this.invalidate("position"),
              this.trigger("changed", {
                property: { name: "position", value: this._current },
              })),
            this._current);
        var t;
      }),
      (c.prototype.invalidate = function (e) {
        return (
          "string" === l.type(e) &&
            ((this._invalidated[e] = !0),
            this.is("valid") && this.leave("valid")),
          l.map(this._invalidated, function (e, t) {
            return t;
          })
        );
      }),
      (c.prototype.reset = function (e) {
        (e = this.normalize(e)) !== n &&
          ((this._speed = 0),
          (this._current = e),
          this.suppress(["translate", "translated"]),
          this.animate(this.coordinates(e)),
          this.release(["translate", "translated"]));
      }),
      (c.prototype.normalize = function (e, t) {
        var i = this._items.length,
          t = t ? 0 : this._clones.length;
        return (
          !this.isNumeric(e) || i < 1
            ? (e = n)
            : (e < 0 || i + t <= e) &&
              (e = ((((e - t / 2) % i) + i) % i) + t / 2),
          e
        );
      }),
      (c.prototype.relative = function (e) {
        return (e -= this._clones.length / 2), this.normalize(e, !0);
      }),
      (c.prototype.maximum = function (e) {
        var t,
          i = this.settings,
          o = this._coordinates.length,
          s = Math.abs(this._coordinates[o - 1]) - this._width,
          n = -1;
        if (i.loop) o = this._clones.length / 2 + this._items.length - 1;
        else if (i.autoWidth || i.merge)
          for (; 1 < o - n; )
            Math.abs(this._coordinates[(t = (o + n) >> 1)]) < s
              ? (n = t)
              : (o = t);
        else
          o = i.center ? this._items.length - 1 : this._items.length - i.items;
        return e && (o -= this._clones.length / 2), Math.max(o, 0);
      }),
      (c.prototype.minimum = function (e) {
        return e ? 0 : this._clones.length / 2;
      }),
      (c.prototype.items = function (e) {
        return e === n
          ? this._items.slice()
          : ((e = this.normalize(e, !0)), this._items[e]);
      }),
      (c.prototype.mergers = function (e) {
        return e === n
          ? this._mergers.slice()
          : ((e = this.normalize(e, !0)), this._mergers[e]);
      }),
      (c.prototype.clones = function (i) {
        function o(e) {
          return e % 2 == 0 ? s + e / 2 : t - (e + 1) / 2;
        }
        var t = this._clones.length / 2,
          s = t + this._items.length;
        return i === n
          ? l.map(this._clones, function (e, t) {
              return o(t);
            })
          : l.map(this._clones, function (e, t) {
              return e === i ? o(t) : null;
            });
      }),
      (c.prototype.speed = function (e) {
        return e !== n && (this._speed = e), this._speed;
      }),
      (c.prototype.coordinates = function (e) {
        var t,
          i = 1,
          o = e - 1;
        return e === n
          ? l.map(
              this._coordinates,
              l.proxy(function (e, t) {
                return this.coordinates(t);
              }, this)
            )
          : (this.settings.center
              ? (this.settings.rtl && ((i = -1), (o = e + 1)),
                (t = this._coordinates[e]),
                (t +=
                  ((this.width() - t + (this._coordinates[o] || 0)) / 2) * i))
              : (t = this._coordinates[o] || 0),
            Math.ceil(t));
      }),
      (c.prototype.duration = function (e, t, i) {
        return 0 === i
          ? 0
          : Math.min(Math.max(Math.abs(t - e), 1), 6) *
              Math.abs(i || this.settings.smartSpeed);
      }),
      (c.prototype.to = function (e, t) {
        var i = this.current(),
          o = e - this.relative(i),
          s = (0 < o) - (o < 0),
          n = this._items.length,
          a = this.minimum(),
          r = this.maximum();
        this.settings.loop
          ? (!this.settings.rewind && Math.abs(o) > n / 2 && (o += -1 * s * n),
            (s = (((((e = i + o) - a) % n) + n) % n) + a) !== e &&
              s - o <= r &&
              0 < s - o &&
              this.reset((i = (e = s) - o)))
          : (e = this.settings.rewind
              ? ((e % (r += 1)) + r) % r
              : Math.max(a, Math.min(r, e))),
          this.speed(this.duration(i, e, t)),
          this.current(e),
          this.$element.is(":visible") && this.update();
      }),
      (c.prototype.next = function (e) {
        (e = e || !1), this.to(this.relative(this.current()) + 1, e);
      }),
      (c.prototype.prev = function (e) {
        (e = e || !1), this.to(this.relative(this.current()) - 1, e);
      }),
      (c.prototype.onTransitionEnd = function (e) {
        if (
          e !== n &&
          (e.stopPropagation(),
          (e.target || e.srcElement || e.originalTarget) !== this.$stage.get(0))
        )
          return !1;
        this.leave("animating"), this.trigger("translated");
      }),
      (c.prototype.viewport = function () {
        var e;
        if (this.options.responsiveBaseElement !== i)
          e = l(this.options.responsiveBaseElement).width();
        else if (i.innerWidth) e = i.innerWidth;
        else {
          if (!o.documentElement || !o.documentElement.clientWidth)
            throw "Can not detect viewport width.";
          e = o.documentElement.clientWidth;
        }
        return e;
      }),
      (c.prototype.replace = function (e) {
        this.$stage.empty(),
          (this._items = []),
          (e = e && (e instanceof jQuery ? e : l(e))),
          (e = this.settings.nestedItemSelector
            ? e.find("." + this.settings.nestedItemSelector)
            : e)
            .filter(function () {
              return 1 === this.nodeType;
            })
            .each(
              l.proxy(function (e, t) {
                (t = this.prepare(t)),
                  this.$stage.append(t),
                  this._items.push(t),
                  this._mergers.push(
                    +t.find("[data-merge]").attr("data-merge") || 1
                  );
              }, this)
            ),
          this.reset(
            this.isNumeric(this.settings.startPosition)
              ? this.settings.startPosition
              : 0
          ),
          this.invalidate("items");
      }),
      (c.prototype.add = function (e, t) {
        var i = this.relative(this._current);
        (t = t === n ? this._items.length : this.normalize(t, !0)),
          (e = e instanceof jQuery ? e : l(e)),
          this.trigger("add", { content: e, position: t }),
          (e = this.prepare(e)),
          0 === this._items.length || t === this._items.length
            ? (0 === this._items.length && this.$stage.append(e),
              0 !== this._items.length && this._items[t - 1].after(e),
              this._items.push(e),
              this._mergers.push(
                +e.find("[data-merge]").attr("data-merge") || 1
              ))
            : (this._items[t].before(e),
              this._items.splice(t, 0, e),
              this._mergers.splice(
                t,
                0,
                +e.find("[data-merge]").attr("data-merge") || 1
              )),
          this._items[i] && this.reset(this._items[i].index()),
          this.invalidate("items"),
          this.trigger("added", { content: e, position: t });
      }),
      (c.prototype.remove = function (e) {
        (e = this.normalize(e, !0)) !== n &&
          (this.trigger("remove", { content: this._items[e], position: e }),
          this._items[e].remove(),
          this._items.splice(e, 1),
          this._mergers.splice(e, 1),
          this.invalidate("items"),
          this.trigger("removed", { content: null, position: e }));
      }),
      (c.prototype.preloadAutoWidthImages = function (e) {
        e.each(
          l.proxy(function (e, t) {
            this.enter("pre-loading"),
              (t = l(t)),
              l(new Image())
                .one(
                  "load",
                  l.proxy(function (e) {
                    t.attr("src", e.target.src),
                      t.css("opacity", 1),
                      this.leave("pre-loading"),
                      this.is("pre-loading") ||
                        this.is("initializing") ||
                        this.refresh();
                  }, this)
                )
                .attr(
                  "src",
                  t.attr("src") ||
                    t.attr("data-src") ||
                    t.attr("data-src-retina")
                );
          }, this)
        );
      }),
      (c.prototype.destroy = function () {
        for (var e in (this.$element.off(".btq.core"),
        this.$stage.off(".btq.core"),
        l(o).off(".btq.core"),
        !1 !== this.settings.responsive &&
          (i.clearTimeout(this.resizeTimer),
          this.off(i, "resize", this._handlers.onThrottledResize)),
        this._plugins))
          this._plugins[e].destroy();
        this.$stage.children(".cloned").remove(),
          this.$stage.unwrap(),
          this.$stage.children().contents().unwrap(),
          this.$stage.children().unwrap(),
          this.$element
            .removeClass(this.options.refreshClass)
            .removeClass(this.options.loadingClass)
            .removeClass(this.options.loadedClass)
            .removeClass(this.options.rtlClass)
            .removeClass(this.options.dragClass)
            .removeClass(this.options.grabClass)
            .attr(
              "class",
              this.$element
                .attr("class")
                .replace(
                  new RegExp(this.options.responsiveClass + "-\\S+\\s", "g"),
                  ""
                )
            )
            .removeData("btq.slidebox");
      }),
      (c.prototype.op = function (e, t, i) {
        var o = this.settings.rtl;
        switch (t) {
          case "<":
            return o ? i < e : e < i;
          case ">":
            return o ? e < i : i < e;
          case ">=":
            return o ? e <= i : i <= e;
          case "<=":
            return o ? i <= e : e <= i;
        }
      }),
      (c.prototype.on = function (e, t, i, o) {
        e.addEventListener
          ? e.addEventListener(t, i, o)
          : e.attachEvent && e.attachEvent("on" + t, i);
      }),
      (c.prototype.off = function (e, t, i, o) {
        e.removeEventListener
          ? e.removeEventListener(t, i, o)
          : e.detachEvent && e.detachEvent("on" + t, i);
      }),
      (c.prototype.trigger = function (e, t, i, o, s) {
        var n = { item: { count: this._items.length, index: this.current() } },
          a = l.camelCase(
            l
              .grep(["on", e, i], function (e) {
                return e;
              })
              .join("-")
              .toLowerCase()
          ),
          r = l.Event(
            [e, "btq", i || "slidebox"].join(".").toLowerCase(),
            l.extend({ relatedTarget: this }, n, t)
          );
        return (
          this._supress[e] ||
            (l.each(this._plugins, function (e, t) {
              t.onTrigger && t.onTrigger(r);
            }),
            this.register({ type: c.Type.Event, name: e }),
            this.$element.trigger(r),
            this.settings &&
              "function" == typeof this.settings[a] &&
              this.settings[a].call(this, r)),
          r
        );
      }),
      (c.prototype.enter = function (e) {
        l.each(
          [e].concat(this._states.tags[e] || []),
          l.proxy(function (e, t) {
            this._states.current[t] === n && (this._states.current[t] = 0),
              this._states.current[t]++;
          }, this)
        );
      }),
      (c.prototype.leave = function (e) {
        l.each(
          [e].concat(this._states.tags[e] || []),
          l.proxy(function (e, t) {
            this._states.current[t]--;
          }, this)
        );
      }),
      (c.prototype.register = function (i) {
        var t;
        i.type === c.Type.Event
          ? (l.event.special[i.name] || (l.event.special[i.name] = {}),
            l.event.special[i.name].btq ||
              ((t = l.event.special[i.name]._default),
              (l.event.special[i.name]._default = function (e) {
                return !t ||
                  !t.apply ||
                  (e.namespace && -1 !== e.namespace.indexOf("btq"))
                  ? e.namespace && -1 < e.namespace.indexOf("btq")
                  : t.apply(this, arguments);
              }),
              (l.event.special[i.name].btq = !0)))
          : i.type === c.Type.State &&
            (this._states.tags[i.name]
              ? (this._states.tags[i.name] = this._states.tags[i.name].concat(
                  i.tags
                ))
              : (this._states.tags[i.name] = i.tags),
            (this._states.tags[i.name] = l.grep(
              this._states.tags[i.name],
              l.proxy(function (e, t) {
                return l.inArray(e, this._states.tags[i.name]) === t;
              }, this)
            )));
      }),
      (c.prototype.suppress = function (e) {
        l.each(
          e,
          l.proxy(function (e, t) {
            this._supress[t] = !0;
          }, this)
        );
      }),
      (c.prototype.release = function (e) {
        l.each(
          e,
          l.proxy(function (e, t) {
            delete this._supress[t];
          }, this)
        );
      }),
      (c.prototype.pointer = function (e) {
        var t = { x: null, y: null };
        return (
          (e =
            (e = e.originalEvent || e || i.event).touches && e.touches.length
              ? e.touches[0]
              : e.changedTouches && e.changedTouches.length
              ? e.changedTouches[0]
              : e).pageX
            ? ((t.x = e.pageX), (t.y = e.pageY))
            : ((t.x = e.clientX), (t.y = e.clientY)),
          t
        );
      }),
      (c.prototype.isNumeric = function (e) {
        return !isNaN(parseFloat(e));
      }),
      (c.prototype.difference = function (e, t) {
        return { x: e.x - t.x, y: e.y - t.y };
      }),
      (l.fn.BTQSlider = function (t) {
        var o = Array.prototype.slice.call(arguments, 1);
        return this.each(function () {
          var e = l(this),
            i = e.data("btq.slidebox");
          i ||
            ((i = new c(this, "object" == typeof t && t)),
            e.data("btq.slidebox", i),
            l.each(
              [
                "next",
                "prev",
                "to",
                "destroy",
                "refresh",
                "replace",
                "add",
                "remove",
              ],
              function (e, t) {
                i.register({ type: c.Type.Event, name: t }),
                  i.$element.on(
                    t + ".btq.slidebox.core",
                    l.proxy(function (e) {
                      e.namespace &&
                        e.relatedTarget !== this &&
                        (this.suppress([t]),
                        i[t].apply(this, [].slice.call(arguments, 1)),
                        this.release([t]));
                    }, i)
                  );
              }
            )),
            "string" == typeof t && "_" !== t.charAt(0) && i[t].apply(i, o);
        });
      }),
      (l.fn.BTQSlider.Constructor = c);
  })(window.Zepto || window.jQuery, window, document),
  !(function (t, i) {
    function o(e) {
      (this._core = e),
        (this._interval = null),
        (this._visible = null),
        (this._handlers = {
          "initialized.btq.slidebox": t.proxy(function (e) {
            e.namespace && this._core.settings.autoRefresh && this.watch();
          }, this),
        }),
        (this._core.options = t.extend({}, o.Defaults, this._core.options)),
        this._core.$element.on(this._handlers);
    }
    (o.Defaults = { autoRefresh: !0, autoRefreshInterval: 500 }),
      (o.prototype.watch = function () {
        this._interval ||
          ((this._visible = this._core.$element.is(":visible")),
          (this._interval = i.setInterval(
            t.proxy(this.refresh, this),
            this._core.settings.autoRefreshInterval
          )));
      }),
      (o.prototype.refresh = function () {
        this._core.$element.is(":visible") !== this._visible &&
          ((this._visible = !this._visible),
          this._core.$element.toggleClass("slide-hidden", !this._visible),
          this._visible &&
            this._core.invalidate("width") &&
            this._core.refresh());
      }),
      (o.prototype.destroy = function () {
        var e, t;
        for (e in (i.clearInterval(this._interval), this._handlers))
          this._core.$element.off(e, this._handlers[e]);
        for (t in Object.getOwnPropertyNames(this))
          "function" != typeof this[t] && (this[t] = null);
      }),
      (t.fn.BTQSlider.Constructor.Plugins.AutoRefresh = o);
  })(window.Zepto || window.jQuery, window, document),
  !(function (r, s) {
    function t(e) {
      (this._core = e),
        (this._loaded = []),
        (this._handlers = {
          "initialized.btq.slidebox change.btq.slidebox resized.btq.slidebox":
            r.proxy(function (e) {
              if (
                e.namespace &&
                this._core.settings &&
                this._core.settings.lazyLoad &&
                ((e.property && "position" == e.property.name) ||
                  "initialized" == e.type)
              ) {
                var t = this._core.settings,
                  i = (t.center && Math.ceil(t.items / 2)) || t.items,
                  o = (t.center && -1 * i) || 0,
                  s =
                    (e.property && void 0 !== e.property.value
                      ? e.property.value
                      : this._core.current()) + o,
                  n = this._core.clones().length,
                  a = r.proxy(function (e, t) {
                    this.load(t);
                  }, this);
                for (
                  0 < t.lazyLoadEager &&
                  ((i += t.lazyLoadEager),
                  t.loop && ((s -= t.lazyLoadEager), i++));
                  o++ < i;

                )
                  this.load(n / 2 + this._core.relative(s)),
                    n && r.each(this._core.clones(this._core.relative(s)), a),
                    s++;
              }
            }, this),
        }),
        (this._core.options = r.extend({}, t.Defaults, this._core.options)),
        this._core.$element.on(this._handlers);
    }
    (t.Defaults = { lazyLoad: !1, lazyLoadEager: 0 }),
      (t.prototype.load = function (e) {
        var t = this._core.$stage.children().children(),
          e = this._core.$stage.children().eq(e),
          i = e && e.find(".lazyload");
        !i ||
          -1 < r.inArray(e.get(0), this._loaded) ||
          (i &&
            t.each(function (e, t) {
              r(t).parent().addClass("loading");
            }),
          i.each(
            r.proxy(function (e, t) {
              var i = r(t),
                o =
                  (1 < s.devicePixelRatio && i.attr("data-src-retina")) ||
                  i.attr("data-src") ||
                  i.attr("data-srcset");
              this._core.trigger("load", { element: i, url: o }, "lazy"),
                i.is("img")
                  ? (i
                      .one(
                        "load.btq.lazy",
                        r.proxy(function () {
                          i.css("opacity", 1),
                            this._core.trigger(
                              "loaded",
                              { element: i, url: o },
                              "lazy"
                            );
                        }, this)
                      )
                      .attr("src", o),
                    i.parent().parent().addClass("done"))
                  : i.is("source")
                  ? (i
                      .one(
                        "load.btq.lazy",
                        r.proxy(function () {
                          this._core.trigger(
                            "loaded",
                            { element: i, url: o },
                            "lazy"
                          );
                        }, this)
                      )
                      .attr("srcset", o),
                    i.parent().parent().addClass("done"))
                  : (((t = new Image()).onload = r.proxy(function () {
                      i.css({
                        "background-image": 'url("' + o + '")',
                        opacity: "1",
                      }),
                        this._core.trigger(
                          "loaded",
                          { element: i, url: o },
                          "lazy"
                        );
                    }, this)),
                    (t.src = o),
                    i.parent().addClass("done"));
            }, this)
          ),
          this._loaded.push(e.get(0)));
      }),
      (t.prototype.destroy = function () {
        var e, t;
        for (e in this.handlers) this._core.$element.off(e, this.handlers[e]);
        for (t in Object.getOwnPropertyNames(this))
          "function" != typeof this[t] && (this[t] = null);
      }),
      (r.fn.BTQSlider.Constructor.Plugins.Lazy = t);
  })(window.Zepto || window.jQuery, window, document),
  !(function (o) {
    function t(e) {
      (this._core = e),
        (this._handlers = {
          "initialized.btq.slidebox refreshed.btq.slidebox": o.proxy(function (
            e
          ) {
            e.namespace && this._core.settings.autoHeight && this.update();
          },
          this),
          "changed.btq.slidebox": o.proxy(function (e) {
            e.namespace &&
              this._core.settings.autoHeight &&
              "position" == e.property.name &&
              this.update();
          }, this),
          "loaded.btq.lazy": o.proxy(function (e) {
            e.namespace &&
              this._core.settings.autoHeight &&
              e.element.closest("." + this._core.settings.itemClass).index() ===
                this._core.current() &&
              this.update();
          }, this),
        }),
        (this._core.options = o.extend({}, t.Defaults, this._core.options)),
        this._core.$element.on(this._handlers);
    }
    (t.Defaults = { autoHeight: !1, autoHeightClass: "autoheight" }),
      (t.prototype.update = function () {
        var e = this._core._current,
          t = e + this._core.settings.items,
          e = this._core.$stage.children().toArray().slice(e, t),
          i = [];
        o.each(e, function (e, t) {
          i.push(o(t).height());
        }),
          (t = Math.max.apply(null, i)),
          this._core.$stage
            .parent()
            .height(t)
            .addClass(this._core.settings.autoHeightClass);
      }),
      (t.prototype.destroy = function () {
        var e, t;
        for (e in this._handlers) this._core.$element.off(e, this._handlers[e]);
        for (t in Object.getOwnPropertyNames(this))
          "function" != typeof this[t] && (this[t] = null);
      }),
      (o.fn.BTQSlider.Constructor.Plugins.AutoHeight = t);
  })(window.Zepto || window.jQuery, (window, document)),
  !(function (d, t) {
    function i(e) {
      (this._core = e),
        (this._videos = {}),
        (this._playing = null),
        (this._handlers = {
          "initialized.btq.slidebox": d.proxy(function (e) {
            e.namespace &&
              this._core.register({
                type: "state",
                name: "playing",
                tags: ["interacting"],
              });
          }, this),
          "resize.btq.slidebox": d.proxy(function (e) {
            e.namespace &&
              this._core.settings.video &&
              this.isInFullScreen() &&
              e.preventDefault();
          }, this),
          "refreshed.btq.slidebox": d.proxy(function (e) {
            e.namespace &&
              this._core.is("resizing") &&
              this._core.$stage.find(".cloned .slide-video-frame").remove();
          }, this),
          "changed.btq.slidebox": d.proxy(function (e) {
            e.namespace &&
              "position" === e.property.name &&
              this._playing &&
              this.stop();
          }, this),
          "prepared.btq.slidebox": d.proxy(function (e) {
            var t;
            !e.namespace ||
              ((t = d(e.content).find(".slide-video")).length &&
                (t.css("display", "none"), this.fetch(t, d(e.content))));
          }, this),
        }),
        (this._core.options = d.extend({}, i.Defaults, this._core.options)),
        this._core.$element.on(this._handlers),
        this._core.$element.on(
          "click.btq.video",
          ".slide-video-play-icon",
          d.proxy(function (e) {
            this.play(e);
          }, this)
        );
    }
    (i.Defaults = { video: !1, videoHeight: !1, videoWidth: !1 }),
      (i.prototype.fetch = function (e, t) {
        var i = e.attr("data-vimeo-id")
            ? "vimeo"
            : e.attr("data-vzaar-id")
            ? "vzaar"
            : "youtube",
          o =
            e.attr("data-vimeo-id") ||
            e.attr("data-youtube-id") ||
            e.attr("data-vzaar-id"),
          s = e.attr("data-width") || this._core.settings.videoWidth,
          n = e.attr("data-height") || this._core.settings.videoHeight,
          a = e.attr("href");
        if (!a) throw new Error("Missing video URL.");
        if (
          -1 <
          (o = a.match(
            /(http:|https:|)\/\/(player.|www.|app.)?(vimeo\.com|youtu(be\.com|\.be|be\.googleapis\.com)|vzaar\.com)\/(video\/|videos\/|embed\/|channels\/.+\/|groups\/.+\/|watch\?v=|v\/)?([A-Za-z0-9._%-]*)(\&\S+)?/
          ))[3].indexOf("youtu")
        )
          i = "youtube";
        else if (-1 < o[3].indexOf("vimeo")) i = "vimeo";
        else {
          if (!(-1 < o[3].indexOf("vzaar")))
            throw new Error("Video URL not supported.");
          i = "vzaar";
        }
        (o = o[6]),
          (this._videos[a] = { type: i, id: o, width: s, height: n }),
          t.attr("data-video", a),
          this.thumbnail(e, this._videos[a]);
      }),
      (i.prototype.thumbnail = function (t, e) {
        function i(e) {
          (o = c.lazyLoad
            ? '<div class="slide-video-tn ' +
              l +
              '" ' +
              r +
              '="' +
              e +
              '"></div>'
            : '<div class="slide-video-tn" style="opacity:1;background-image:url(' +
              e +
              ')"></div>'),
            t.after(o),
            t.after('<div class="slide-video-play-icon"></div>');
        }
        var o,
          s,
          n =
            e.width && e.height
              ? 'style="width:' + e.width + "px;height:" + e.height + 'px;"'
              : "",
          a = t.find("img"),
          r = "src",
          l = "",
          c = this._core.settings;
        if (
          (t.wrap('<div class="slide-video-wrapper"' + n + "></div>"),
          this._core.settings.lazyLoad && ((r = "data-src"), (l = "lazyload")),
          a.length)
        )
          return i(a.attr(r)), a.remove(), !1;
        "youtube" === e.type
          ? ((s = "//img.youtube.com/vi/" + e.id + "/maxresdefault.jpg"), i(s))
          : "vimeo" === e.type
          ? d.ajax({
              type: "GET",
              url: "//vimeo.com/api/v2/video/" + e.id + ".json",
              jsonp: "callback",
              dataType: "jsonp",
              success: function (e) {
                (s = e[0].thumbnail_large), i(s);
              },
            })
          : "vzaar" === e.type &&
            d.ajax({
              type: "GET",
              url: "//vzaar.com/api/videos/" + e.id + ".json",
              jsonp: "callback",
              dataType: "jsonp",
              success: function (e) {
                (s = e.framegrab_url), i(s);
              },
            });
      }),
      (i.prototype.stop = function () {
        this._core.trigger("stop", null, "video"),
          this._playing.find(".slide-video-frame").remove(),
          this._playing.removeClass("slide-video-playing"),
          (this._playing = null),
          this._core.leave("playing"),
          this._core.trigger("stopped", null, "video");
      }),
      (i.prototype.play = function (e) {
        var t,
          e = d(e.target).closest("." + this._core.settings.itemClass),
          i = this._videos[e.attr("data-video")],
          o = i.width || "100%",
          s = i.height || this._core.$stage.height();
        this._playing ||
          (this._core.enter("playing"),
          this._core.trigger("play", null, "video"),
          (e = this._core.items(this._core.relative(e.index()))),
          this._core.reset(e.index()),
          "youtube" === i.type
            ? (t =
                '<iframe id="VYT" width="' +
                o +
                '" height="' +
                s +
                '" src="//www.youtube.com/embed/' +
                i.id +
                '?autoplay=1&enablejsapi=1&controls=1&loop=1&color=white&rel=0" frameborder="0" allowfullscreen></iframe>')
            : "vimeo" === i.type
            ? (t =
                '<iframe src="//player.vimeo.com/video/' +
                i.id +
                '?autoplay=1" width="' +
                o +
                '" height="' +
                s +
                '" frameborder="0" webkitallowfullscreen mozallowfullscreen allowfullscreen></iframe>')
            : "vzaar" === i.type &&
              (t =
                '<iframe frameborder="0"height="' +
                s +
                '"width="' +
                o +
                '" allowfullscreen mozallowfullscreen webkitAllowFullScreen src="//view.vzaar.com/' +
                i.id +
                '/player?autoplay=true"></iframe>'),
          ("youtube" === i.type &&
            d(".slide-item.center .slide-video-frame").length) ||
            d('<div class="slide-video-frame">' + t + "</div>").insertAfter(
              e.find(".slide-video")
            ),
          (this._playing = e.addClass("slide-video-playing")));
      }),
      (i.prototype.isInFullScreen = function () {
        var e =
          t.fullscreenElement ||
          t.mozFullScreenElement ||
          t.webkitFullscreenElement;
        return e && d(e).parent().hasClass("slide-video-frame");
      }),
      (i.prototype.destroy = function () {
        var e, t;
        for (e in (this._core.$element.off("click.btq.video"), this._handlers))
          this._core.$element.off(e, this._handlers[e]);
        for (t in Object.getOwnPropertyNames(this))
          "function" != typeof this[t] && (this[t] = null);
      }),
      (d.fn.BTQSlider.Constructor.Plugins.Video = i);
  })(window.Zepto || window.jQuery, (window, document)),
  !(function (a) {
    function t(e) {
      (this.core = e),
        (this.core.options = a.extend({}, t.Defaults, this.core.options)),
        (this.swapping = !0),
        (this.previous = void 0),
        (this.next = void 0),
        (this.handlers = {
          "change.btq.slidebox": a.proxy(function (e) {
            e.namespace &&
              "position" == e.property.name &&
              ((this.previous = this.core.current()),
              (this.next = e.property.value));
          }, this),
          "drag.btq.slidebox dragged.btq.slidebox translated.btq.slidebox":
            a.proxy(function (e) {
              e.namespace && (this.swapping = "translated" == e.type);
            }, this),
          "translate.btq.slidebox": a.proxy(function (e) {
            e.namespace &&
              this.swapping &&
              (this.core.options.animateOut || this.core.options.animateIn) &&
              this.swap();
          }, this),
        }),
        this.core.$element.on(this.handlers);
    }
    (t.Defaults = { animateOut: !1, animateIn: !1 }),
      (t.prototype.swap = function () {
        var e, t, i, o, s, n;
        1 === this.core.settings.items &&
          a.support.animation &&
          a.support.transition &&
          (this.core.speed(0),
          (t = a.proxy(this.clear, this)),
          (i = this.core.$stage.children().eq(this.previous)),
          (o = this.core.$stage.children().eq(this.next)),
          (s = this.core.settings.animateIn),
          (n = this.core.settings.animateOut),
          this.core.current() !== this.previous &&
            (n &&
              ((e =
                this.core.coordinates(this.previous) -
                this.core.coordinates(this.next)),
              i
                .one(a.support.animation.end, t)
                .css({ left: e + "px" })
                .addClass("animated animated-out")
                .addClass(n)),
            s &&
              o
                .one(a.support.animation.end, t)
                .addClass("animated animated-in")
                .addClass(s)));
      }),
      (t.prototype.clear = function (e) {
        a(e.target)
          .css({ left: "" })
          .removeClass("animated animated-out animated-in")
          .removeClass(this.core.settings.animateIn)
          .removeClass(this.core.settings.animateOut),
          this.core.onTransitionEnd();
      }),
      (t.prototype.destroy = function () {
        var e, t;
        for (e in this.handlers) this.core.$element.off(e, this.handlers[e]);
        for (t in Object.getOwnPropertyNames(this))
          "function" != typeof this[t] && (this[t] = null);
      }),
      (a.fn.BTQSlider.Constructor.Plugins.Animate = t);
  })(window.Zepto || window.jQuery, (window, document)),
  !(function (i, o, s) {
    function t(e) {
      (this._core = e),
        (this._timeout = null),
        (this._paused = !1),
        (this._handlers = {
          "changed.btq.slidebox": i.proxy(function (e) {
            e.namespace && "settings" === e.property.name
              ? this._core.settings.autoplay
                ? this.play()
                : this.stop()
              : e.namespace &&
                "position" === e.property.name &&
                this._core.settings.autoplay &&
                this._setAutoPlayInterval();
          }, this),
          "initialized.btq.slidebox": i.proxy(function (e) {
            e.namespace && this._core.settings.autoplay && this.play();
          }, this),
          "play.btq.autoplay": i.proxy(function (e, t, i) {
            e.namespace && this.play(t, i);
          }, this),
          "stop.btq.autoplay": i.proxy(function (e) {
            e.namespace && this.stop();
          }, this),
          "mouseover.btq.autoplay": i.proxy(function () {
            this._core.settings.autoplayHoverPause &&
              this._core.is("rotating") &&
              this.pause();
          }, this),
          "mouseleave.btq.autoplay": i.proxy(function () {
            this._core.settings.autoplayHoverPause &&
              this._core.is("rotating") &&
              this.play();
          }, this),
          "touchstart.btq.core": i.proxy(function () {
            this._core.settings.autoplayHoverPause &&
              this._core.is("rotating") &&
              this.pause();
          }, this),
          "touchend.btq.core": i.proxy(function () {
            this._core.settings.autoplayHoverPause && this.play();
          }, this),
        }),
        this._core.$element.on(this._handlers),
        (this._core.options = i.extend({}, t.Defaults, this._core.options));
    }
    (t.Defaults = {
      autoplay: !1,
      autoplayTimeout: 5e3,
      autoplayHoverPause: !1,
      autoplaySpeed: !1,
    }),
      (t.prototype.play = function (e, t) {
        (this._paused = !1),
          this._core.is("rotating") ||
            (this._core.enter("rotating"), this._setAutoPlayInterval());
      }),
      (t.prototype._getNextTimeout = function (e, t) {
        return (
          this._timeout && o.clearTimeout(this._timeout),
          o.setTimeout(
            i.proxy(function () {
              this._paused ||
                this._core.is("busy") ||
                this._core.is("interacting") ||
                s.hidden ||
                this._core.next(t || this._core.settings.autoplaySpeed);
            }, this),
            e || this._core.settings.autoplayTimeout
          )
        );
      }),
      (t.prototype._setAutoPlayInterval = function () {
        this._timeout = this._getNextTimeout();
      }),
      (t.prototype.stop = function () {
        this._core.is("rotating") &&
          (o.clearTimeout(this._timeout), this._core.leave("rotating"));
      }),
      (t.prototype.pause = function () {
        this._core.is("rotating") && (this._paused = !0);
      }),
      (t.prototype.destroy = function () {
        var e, t;
        for (e in (this.stop(), this._handlers))
          this._core.$element.off(e, this._handlers[e]);
        for (t in Object.getOwnPropertyNames(this))
          "function" != typeof this[t] && (this[t] = null);
      }),
      (i.fn.BTQSlider.Constructor.Plugins.autoplay = t);
  })(window.Zepto || window.jQuery, window, document),
  !(function (s) {
    "use strict";
    function t(e) {
      (this._core = e),
        (this._initialized = !1),
        (this._pages = []),
        (this._controls = {}),
        (this._templates = []),
        (this.$element = this._core.$element),
        (this._overrides = {
          next: this._core.next,
          prev: this._core.prev,
          to: this._core.to,
        }),
        (this._handlers = {
          "prepared.btq.slidebox": s.proxy(function (e) {
            e.namespace &&
              this._core.settings.dotsData &&
              this._templates.push(
                '<div class="' +
                  this._core.settings.dotClass +
                  '">' +
                  s(e.content)
                    .find("[data-dot]")
                    .addBack("[data-dot]")
                    .attr("data-dot") +
                  "</div>"
              );
          }, this),
          "added.btq.slidebox": s.proxy(function (e) {
            e.namespace &&
              this._core.settings.dotsData &&
              this._templates.splice(e.position, 0, this._templates.pop());
          }, this),
          "remove.btq.slidebox": s.proxy(function (e) {
            e.namespace &&
              this._core.settings.dotsData &&
              this._templates.splice(e.position, 1);
          }, this),
          "changed.btq.slidebox": s.proxy(function (e) {
            e.namespace && "position" == e.property.name && this.draw();
          }, this),
          "initialized.btq.slidebox": s.proxy(function (e) {
            e.namespace &&
              !this._initialized &&
              (this._core.trigger("initialize", null, "navigation"),
              this.initialize(),
              this.update(),
              this.draw(),
              (this._initialized = !0),
              this._core.trigger("initialized", null, "navigation"));
          }, this),
          "refreshed.btq.slidebox": s.proxy(function (e) {
            e.namespace &&
              this._initialized &&
              (this._core.trigger("refresh", null, "navigation"),
              this.update(),
              this.draw(),
              this._core.trigger("refreshed", null, "navigation"));
          }, this),
        }),
        (this._core.options = s.extend({}, t.Defaults, this._core.options)),
        this.$element.on(this._handlers);
    }
    (t.Defaults = {
      nav: !1,
      navText: ["", ""],
      navSpeed: !1,
      navElement: "div",
      navContainer: !1,
      navContainerClass: "slide-buttons",
      navClass: ["slide-prev", "slide-next"],
      slideBy: 1,
      dotClass: "slide-page",
      dotsClass: "slide-pagination",
      dots: !0,
      dotsEach: !1,
      dotsData: !1,
      dotsSpeed: !1,
      dotsContainer: !1,
      dotNum: !1,
      dotSvg: !1,
    }),
      (t.prototype.initialize = function () {
        var e,
          i = this._core.settings;
        for (e in ((this._controls.$relative = (
          i.navContainer
            ? s(i.navContainer)
            : s("<div>").addClass(i.navContainerClass).appendTo(this.$element)
        ).addClass("disabled")),
        (this._controls.$previous = s("<" + i.navElement + ">")
          .addClass(i.navClass[0])
          .html(i.navText[0])
          .prependTo(this._controls.$relative)
          .on(
            "click",
            s.proxy(function (e) {
              this.prev(i.navSpeed);
            }, this)
          )),
        (this._controls.$next = s("<" + i.navElement + ">")
          .addClass(i.navClass[1])
          .html(i.navText[1])
          .appendTo(this._controls.$relative)
          .on(
            "click",
            s.proxy(function (e) {
              this.next(i.navSpeed);
            }, this)
          )),
        i.dotsData ||
          (this._templates = [
            s("<div>")
              .addClass(i.dotClass)
              .append(s("<span>"))
              .prop("outerHTML"),
          ]),
        (this._controls.$absolute = (
          i.dotsContainer
            ? s(i.dotsContainer)
            : s("<div>").addClass(i.dotsClass).appendTo(this.$element)
        ).addClass("disabled")),
        this._controls.$absolute.on(
          "click",
          "div",
          s.proxy(function (e) {
            var t = (
              s(e.target).parent().is(this._controls.$absolute)
                ? s(e.target)
                : s(e.target).parent()
            ).index();
            e.preventDefault(), this.to(t, i.dotsSpeed);
          }, this)
        ),
        this._overrides))
          this._core[e] = s.proxy(this[e], this);
      }),
      (t.prototype.destroy = function () {
        var e, t, i, o;
        for (e in this._handlers) this.$element.off(e, this._handlers[e]);
        for (t in this._controls) this._controls[t].remove();
        for (o in this.overides) this._core[o] = this._overrides[o];
        for (i in Object.getOwnPropertyNames(this))
          "function" != typeof this[i] && (this[i] = null);
      }),
      (t.prototype.update = function () {
        var e,
          t,
          i = this._core.clones().length / 2,
          o = i + this._core.items().length,
          s = this._core.maximum(!0),
          n = this._core.settings,
          a = n.center || n.autoWidth || n.dotsData ? 1 : n.dotsEach || n.items;
        if (
          ("page" !== n.slideBy && (n.slideBy = Math.min(n.slideBy, n.items)),
          n.dots || "page" == n.slideBy)
        )
          for (this._pages = [], e = i, t = 0; e < o; e++) {
            if (a <= t || 0 === t) {
              if (
                (this._pages.push({
                  start: Math.min(s, e - i),
                  end: e - i + a - 1,
                }),
                Math.min(s, e - i) === s)
              )
                break;
              (t = 0), 0;
            }
            t += this._core.mergers(this._core.relative(e));
          }
      }),
      (t.prototype.draw = function () {
        var e = this._core.settings,
          t = this._core.items().length <= e.items,
          i = this._core.relative(this._core.current()),
          o = e.loop || e.rewind;
        this._controls.$relative.toggleClass("disabled", !e.nav || t),
          e.nav &&
            (this._controls.$previous.toggleClass(
              "disabled",
              !o && i <= this._core.minimum(!0)
            ),
            this._controls.$next.toggleClass(
              "disabled",
              !o && i >= this._core.maximum(!0)
            )),
          this._controls.$absolute.toggleClass("disabled", !e.dots || t),
          e.dots &&
            ((o =
              this._pages.length - this._controls.$absolute.children().length),
            e.dotsData && 0 != o
              ? this._controls.$absolute.html(this._templates.join(""))
              : 0 < o
              ? this._controls.$absolute.append(
                  new Array(1 + o).join(this._templates[0])
                )
              : o < 0 && this._controls.$absolute.children().slice(o).remove(),
            1 == e.dotNum &&
              0 != o &&
              this._controls.$absolute.children().each(function (e, t) {
                s(t).children().addClass("dot-number"),
                  s(this)
                    .children()
                    .text(e + 1);
              }),
            e.dotSvg &&
              0 != o &&
              this._controls.$absolute.children().each(function (e, t) {
                s(t)
                  .children()
                  .append(
                    '<svg><circle class="circle-outer" cx="8" cy="8" r="6.2"/></svg>'
                  );
              }),
            this._controls.$absolute.find(".active").removeClass("active"),
            this._controls.$absolute
              .children()
              .eq(s.inArray(this.current(), this._pages))
              .addClass("active"));
      }),
      (t.prototype.onTrigger = function (e) {
        var t = this._core.settings;
        e.page = {
          index: s.inArray(this.current(), this._pages),
          count: this._pages.length,
          size:
            t &&
            (t.center || t.autoWidth || t.dotsData ? 1 : t.dotsEach || t.items),
        };
      }),
      (t.prototype.current = function () {
        var i = this._core.relative(this._core.current());
        return s
          .grep(
            this._pages,
            s.proxy(function (e, t) {
              return e.start <= i && e.end >= i;
            }, this)
          )
          .pop();
      }),
      (t.prototype.getPosition = function (e) {
        var t,
          i,
          o = this._core.settings;
        return (
          "page" == o.slideBy
            ? ((t = s.inArray(this.current(), this._pages)),
              (i = this._pages.length),
              e ? ++t : --t,
              (t = this._pages[((t % i) + i) % i].start))
            : ((t = this._core.relative(this._core.current())),
              (i = this._core.items().length),
              e ? (t += o.slideBy) : (t -= o.slideBy)),
          t
        );
      }),
      (t.prototype.next = function (e) {
        s.proxy(this._overrides.to, this._core)(this.getPosition(!0), e);
      }),
      (t.prototype.prev = function (e) {
        s.proxy(this._overrides.to, this._core)(this.getPosition(!1), e);
      }),
      (t.prototype.to = function (e, t, i) {
        !i && this._pages.length
          ? ((i = this._pages.length),
            s.proxy(this._overrides.to, this._core)(
              this._pages[((e % i) + i) % i].start,
              t
            ))
          : s.proxy(this._overrides.to, this._core)(e, t);
      }),
      (s.fn.BTQSlider.Constructor.Plugins.Navigation = t);
  })(window.Zepto || window.jQuery, (window, document)),
  !(function (o, s) {
    "use strict";
    function t(e) {
      (this._core = e),
        (this._hashes = {}),
        (this.$element = this._core.$element),
        (this._handlers = {
          "initialized.btq.slidebox": o.proxy(function (e) {
            e.namespace &&
              "URLHash" === this._core.settings.startPosition &&
              o(s).trigger("hashchange.btq.navigation");
          }, this),
          "prepared.btq.slidebox": o.proxy(function (e) {
            var t;
            e.namespace &&
              (t = o(e.content)
                .find("[data-hash]")
                .addBack("[data-hash]")
                .attr("data-hash")) &&
              (this._hashes[t] = e.content);
          }, this),
          "changed.btq.slidebox": o.proxy(function (e) {
            var i;
            e.namespace &&
              "position" === e.property.name &&
              ((i = this._core.items(
                this._core.relative(this._core.current())
              )),
              (e = o
                .map(this._hashes, function (e, t) {
                  return e === i ? t : null;
                })
                .join()) &&
                s.location.hash.slice(1) !== e &&
                (s.location.hash = e));
          }, this),
        }),
        (this._core.options = o.extend({}, t.Defaults, this._core.options)),
        this.$element.on(this._handlers),
        o(s).on(
          "hashchange.btq.navigation",
          o.proxy(function (e) {
            var t = s.location.hash.substring(1),
              i = this._core.$stage.children(),
              i = this._hashes[t] && i.index(this._hashes[t]);
            void 0 !== i &&
              i !== this._core.current() &&
              this._core.to(this._core.relative(i), !1, !0);
          }, this)
        );
    }
    (t.Defaults = { URLhashListener: !1 }),
      (t.prototype.destroy = function () {
        var e, t;
        for (e in (o(s).off("hashchange.btq.navigation"), this._handlers))
          this._core.$element.off(e, this._handlers[e]);
        for (t in Object.getOwnPropertyNames(this))
          "function" != typeof this[t] && (this[t] = null);
      }),
      (o.fn.BTQSlider.Constructor.Plugins.Hash = t);
  })(window.Zepto || window.jQuery, window, document),
  !(function (s) {
    var n = s("<support>").get(0).style,
      a = "Webkit Moz O ms".split(" "),
      e = {
        transition: {
          end: {
            WebkitTransition: "webkitTransitionEnd",
            MozTransition: "transitionend",
            OTransition: "oTransitionEnd",
            transition: "transitionend",
          },
        },
        animation: {
          end: {
            WebkitAnimation: "webkitAnimationEnd",
            MozAnimation: "animationend",
            OAnimation: "oAnimationEnd",
            animation: "animationend",
          },
        },
      },
      t = function () {
        return !!r("transform");
      },
      i = function () {
        return !!r("perspective");
      },
      o = function () {
        return !!r("animation");
      };
    function r(e, i) {
      var o = !1,
        t = e.charAt(0).toUpperCase() + e.slice(1);
      return (
        s.each((e + " " + a.join(t + " ") + t).split(" "), function (e, t) {
          if (void 0 !== n[t]) return (o = !i || t), !1;
        }),
        o
      );
    }
    function l(e) {
      return r(e, !0);
    }
    !(function () {
      return !!r("transition");
    })() ||
      ((s.support.transition = new String(l("transition"))),
      (s.support.transition.end = e.transition.end[s.support.transition])),
      o() &&
        ((s.support.animation = new String(l("animation"))),
        (s.support.animation.end = e.animation.end[s.support.animation])),
      t() &&
        ((s.support.transform = new String(l("transform"))),
        (s.support.transform3d = i()));
  })(window.Zepto || window.jQuery, (window, document));
var UA = navigator.userAgent,
  HTML = document.documentElement,
  isFirefox = "undefined" != typeof InstallTrigger,
  isSafari =
    /constructor/i.test(window.HTMLElement) ||
    "[object SafariRemoteNotification]" ===
      (!window.safari || safari.pushNotification).toString(),
  isIE9 = /MSIE 9/i.test(UA),
  isIE10 = /MSIE 10/i.test(UA),
  isIE11 = /rv:11.0/i.test(UA),
  isIE = !!document.documentMode,
  isEdge = !isIE && !!window.StyleMedia && !isIE11,
  isChrome =
    -1 < UA.indexOf("Chrome") || (!!window.chrome && !!window.chrome.webstore),
  Mobile = window.matchMedia("(max-width: 1024px)"),
  Touch =
    /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
      navigator.userAgent
    ) || "ontouchstart" in document.documentElement,
  iOS = !!navigator.platform && /iPad|iPhone|iPod/.test(navigator.platform),
  NotSupport =
    (iOS && HTML.classList.add("is-iOS"),
    1 == Touch && HTML.classList.add("is-touch"),
    isFirefox
      ? HTML.classList.add("is-Firefox")
      : isEdge
      ? HTML.classList.add("is-Edge")
      : isSafari
      ? HTML.classList.add("is-Safari")
      : isChrome && HTML.classList.add("is-Chrome"),
    isIE9 || isIE10 || isIE11 || isIE || isEdge);
function changeUrl(e, t, i, o, s, n, a) {
  void 0 !== window.history.pushState &&
    document.URL != e &&
    "" != e &&
    window.history.pushState(
      {
        path: e,
        dataName: s,
        title: t,
        keyword: o,
        description: i,
        titleog: n,
        descriptionog: a,
      },
      "",
      e
    ),
    "" != t &&
      ($("#hdtitle").html(t),
      $('meta[property="og:description"]').remove(),
      $("#hdtitle").after(
        '<meta property="og:description" content="' + a + '">'
      ),
      $('meta[property="og:title"]').remove(),
      $("#hdtitle").after('<meta property="og:title" content="' + n + '">'),
      $('meta[property="og:url"]').remove(),
      $("#hdtitle").after('<meta property="og:url" content="' + e + '">'),
      $("meta[name=keywords]").remove(),
      $("#hdtitle").after('<meta name="keywords" content="' + o + '">'),
      $("meta[name=description]").remove(),
      $("#hdtitle").after('<meta name="description" content="' + i + '">')),
    $("#changlanguage_redirect").val(e);
}
gsap.config({ nullTargetWarn: !1 });
var Loadx = 0,
  PathLength,
  timeX,
  player;
function RanDom(e, t) {
  return Math.max(Math.random() * (0.2 + t - e) + e);
}
function ResizeWindows() {
  $(window).height(), $(window).width();
  var e,
    t,
    i = $(window).height() <= $(window).width(),
    o = $(window).width(),
    s = $(window).height(),
    n =
      (Mobile.matches
        ? HTML.classList.add("is-mobile")
        : HTML.classList.remove("is-mobile"),
      o / 2600),
    a = s / 1600,
    r = s / 2e3,
    l = o / 2e3,
    c = o / 1800;
  $("#news-page").length &&
    $(".grid").each(function (e, t) {
      2 <= $(t).find(".group").length && $(".group").addClass("after-group");
    }),
    o <= 1100
      ? ($(".scrollA, .scrollB,.scrollC").length &&
          $(".scrollA, .scrollB,.scrollC").getNiceScroll().remove(),
        $(".news-text img").addClass("zoom-pic"),
        (e = $(".facilities-bg").height()),
        (t = $(".apartment-bg").height() - 200),
        1 == i
          ? ($(".apartment-map").css({ height: t * l }),
            $(".apartment-bg").scale(l),
            900 <= o
              ? $(".facilities-bg.full-ground").css({
                  left: o / 2 - 1180,
                  top: $(".facilities-map").height() / 2 - 800,
                })
              : $(".facilities-bg.full-ground").css({
                  left: o / 2 - 1200,
                  top: $(".facilities-map").height() / 2 - 800,
                }))
          : ($(".apartment-map").css({ height: t * c }),
            $(".apartment-bg").scale(c),
            760 <= o
              ? $(".facilities-bg.full-ground").css({
                  left: o / 2 - 1210,
                  top: $(".facilities-map").height() / 2 - 800,
                })
              : 540 <= o && o < 760
              ? $(".facilities-bg.full-ground").css({
                  left: o / 2 - 1215,
                  top: $(".facilities-map").height() / 2 - 800,
                })
              : $(".facilities-bg.full-ground").css({
                  left: o / 2 - 1250,
                  top: $(".facilities-map").height() / 2 - 800,
                })),
        $(".facilities-map").css({ height: e * l }),
        $(".facilities-bg.full-ground").scale(l),
        $(".facilities-bg:not(.full-ground)").scale(l),
        $(".facilities-bg:not(.full-ground)").css({
          left: o / 2 - 1300,
          top: $(".facilities-map").height() / 2 - 800,
        }),
        $(".apartment-bg").css({
          left: o / 2 - 1300,
          top: $(".apartment-map").height() / 2 - 800,
        }),
        $(".slogan").css({
          top:
            $(".home-intro .bg-cover").height() -
            $(".slogan").innerHeight() -
            30,
        }))
      : 1100 < o &&
        (0.59 <= s / o
          ? ($(".facilities-bg.full-ground").scale(r),
            $(".facilities-bg:not(.full-ground), .apartment-bg").scale(a))
          : ($(".facilities-bg:not(.full-ground),  .apartment-bg").scale(n),
            $(".facilities-bg.full-ground").scale(a)),
        $(".facilities-map, .apartment-map").height(s),
        $(".apartment-bg").css({ left: o / 2 - 1300, top: s / 2 - 800 }),
        $(".facilities-bg").css({ left: o / 2 - 1300, top: s / 2 - 800 }),
        $(".slogan").css({ top: "auto" }),
        $(".news-text img").removeClass("zoom-pic"));
}
{
  function AniIMG() {
    var s = new TimelineMax();
    $(".item-faci-home").each(function (e, t) {
      var t = $(t).find(".svgMask clipPath path"),
        i = $(t).attr("pathdata"),
        o = $(t).attr("pathdata2");
      1100 < $(window).width()
        ? s.to($(t), 0.1, { attr: { d: o }, ease: Power0.easeInOut })
        : s.to($(t), 0.1, { attr: { d: i }, ease: Power0.easeInOut });
    });
  }
  $(".item-faci-home").length &&
    ((PathLength = $("clipPath path").attr("pathdata")),
    PathLength && AniIMG());
}
function Done() {
  ResizeWindows(),
    SlidePicture(),
    $(".box-img img").length && $(".box-img img").clipPath(),
    $(".go-top").removeClass("show"),
    1100 < $(window).width() && BoxSlide(),
    $(".container")
      .stop()
      .animate({ opacity: 1 }, 600, "linear", function () {
        ContentLoad(), $(".loadicon").remove();
      }),
    Loadpic();
}
function Loadpic() {
  $(".pic-img, .pic-thumb, .pic-progress").each(function (e, t) {
    var i = $(t).find("img").attr("src");
    i &&
      ((i = i.replace(/(^url\()|(\)$|[\"\'])/g, "")),
      $(t).css({ "background-image": "url(" + i + ")" }));
  });
}
!(function (c) {
  c.fn.clipPath = function () {
    return (
      this.filter("[data-mask]").each(function (e) {
        var t = c(this).attr("data-mask"),
          i = c(this).attr("data-path"),
          o = c(this).attr("data-path2"),
          s = c(this).attr("src"),
          n = c(this).attr("data-width"),
          a = c(this).attr("data-height"),
          r = parseFloat(n, 10),
          l = parseFloat(a, 10);
        (i = c(
          i
            ? '<svg xmlns="https://www.w3.org/2000/svg" class="svgMask"  x="0px" y="0px" width="' +
                n +
                '" height="' +
                a +
                '" viewBox="0 0 ' +
                r +
                " " +
                l +
                '"><defs><clipPath id="maskID' +
                e +
                '"><path d="' +
                t +
                '" pathdata="' +
                i +
                '" pathdata2="' +
                o +
                '"/></clipPath></defs><image clip-path="url(#maskID' +
                e +
                ')" width="' +
                n +
                '" height="' +
                a +
                '" xlink:href="' +
                s +
                '" /></svg>'
            : '<svg xmlns="https://www.w3.org/2000/svg" class="svgMask" x="0px" y="0px" width="' +
                n +
                '" height="' +
                a +
                '" viewBox="0 0 ' +
                r +
                " " +
                l +
                '"><defs><clipPath id="maskID' +
                e +
                '"><path d="' +
                t +
                '"/></clipPath></defs><image clip-path="url(#maskID' +
                e +
                ')" width="' +
                n +
                '" height="' +
                a +
                '" xlink:href="' +
                s +
                '"/></svg>'
        )),
          c(this).parent().replaceWith(i),
          delete t;
      }),
      this
    );
  };
})(jQuery),
  $(document).ready(function () {
    ResizeWindows(),
      $(".slogan  h2").lettering(),
      $(".loadicon").hasClass("loader") ||
        ($(".loadicon").show(),
        $(".loadicon").addClass("loader"),
        setTimeout(function () {
          $(".loadicon, .mask").addClass("show");
        }, 1200)),
      $("#news-page, #progress-page").length &&
        $(".logo, .right-header, .box-nav").addClass("align-left"),
      $("#apartment-page, #facilities-page").length &&
        ($(".logo").addClass("align-left"),
        $(".right-header").addClass("align-right")),
      isIE10 || isIE11
        ? $("body").addClass("is-IE")
        : isEdge
        ? $("body").addClass("is-Edge")
        : iOS
        ? $("body").addClass("is-IOS")
        : isSafari
        ? $("body").addClass("is-Safari")
        : isChrome && $("body").addClass("is-Chrome"),
      $(".box-nav li").length <= 1 &&
        ($(".box-nav").css({ display: "none" }),
        $(".box-slider").addClass("single")),
      1100 < $(window).width() && $("img.map").length && $(".map").maphilight();
  }),
  $(window).on("beforeunload", function () {
    $(window).scrollTop(0);
  }),
  !(function (e) {
    "function" == typeof define && define.amd
      ? define(["jquery"], e)
      : "object" == typeof exports
      ? (module.exports = e(require("jquery")))
      : e(jQuery);
  })(function (c) {
    var d,
      h,
      o,
      u = [],
      p = document,
      m = window,
      f = p.documentElement;
    function t() {
      if (u.length) {
        var e,
          t,
          i = 0,
          o = c.map(u, function (e) {
            var t = e.data.selector,
              e = e.$element;
            return t ? e.find(t) : e;
          });
        for (
          d =
            d ||
            (t =
              (t = { height: m.innerHeight, width: m.innerWidth }).height ||
              (!(e = p.compatMode) && c.support.boxModel)
                ? t
                : {
                    height: (e = "CSS1Compat" === e ? f : p.body).clientHeight,
                    width: e.clientWidth,
                  }),
            h = h || {
              top: m.pageYOffset || f.scrollTop || p.body.scrollTop,
              left: m.pageXOffset || f.scrollLeft || p.body.scrollLeft,
            };
          i < u.length;
          i++
        )
          if (c.contains(f, o[i][0])) {
            var s = c(o[i]),
              n = s[0].offsetHeight,
              a = s[0].offsetWidth,
              r = s.offset(),
              l = s.data("InView");
            if (!h || !d) return;
            r.top + n > h.top &&
            r.top < h.top + d.height &&
            r.left + a > h.left &&
            r.left < h.left + d.width
              ? l || s.data("InView", !0).trigger("InView", [!0])
              : l && s.data("InView", !1).trigger("InView", [!1]);
          }
      }
    }
    (c.event.special.InView = {
      add: function (e) {
        u.push({ data: e, $element: c(this), element: this }),
          !o && u.length && (o = setInterval(t, 250));
      },
      remove: function (e) {
        for (var t = 0; t < u.length; t++) {
          var i = u[t];
          if (i.element === this && i.data.guid === e.guid) {
            u.splice(t, 1);
            break;
          }
        }
        u.length || (clearInterval(o), (o = null));
      },
    }),
      c(m).on("scroll resize scrollstop", function () {
        d = h = null;
      }),
      !f.addEventListener &&
        f.attachEvent &&
        f.attachEvent("onfocusin", function () {
          h = null;
        });
  }),
  !(function (e, t) {
    "function" == typeof define && define.amd
      ? define(["jquery"], t)
      : t(e.jQuery);
  })(this, function (c) {
    var r,
      l,
      d,
      h,
      e,
      o,
      u,
      p,
      m,
      f,
      g,
      s,
      v = !!document.createElement("canvas").getContext;
    ((e = document.createElement("div")).innerHTML =
      '<v:shape id="vml_flag1" adj="1" />'),
      ((e = e.firstChild).style.behavior = "url(#default#VML)"),
      (r = !e || "object" == typeof e.adj),
      v || r
        ? ((g = v
            ? ((o = function (e) {
                return Math.max(0, Math.min(parseInt(e, 16), 255));
              }),
              (u = function (e, t) {
                return (
                  "rgba(" +
                  o(e.substr(0, 2)) +
                  "," +
                  o(e.substr(2, 2)) +
                  "," +
                  o(e.substr(4, 2)) +
                  "," +
                  t +
                  ")"
                );
              }),
              (p = function (e) {
                var t = c(
                  '<canvas style="width:' +
                    c(e).width() +
                    "px;height:" +
                    c(e).height() +
                    'px;"></canvas>'
                ).get(0);
                return (
                  t
                    .getContext("2d")
                    .clearRect(0, 0, c(e).width(), c(e).height()),
                  t
                );
              }),
              (m = function (e, t, o, s, n) {
                if (((s = s || 0), (n = n || 0), e.beginPath(), "rect" == t))
                  e.rect(o[0] + s, o[1] + n, o[2] - o[0], o[3] - o[1]);
                else if ("poly" == t)
                  for (
                    e.moveTo(o[0] + s, o[1] + n), i = 2;
                    i < o.length;
                    i += 2
                  )
                    e.lineTo(o[i] + s, o[i + 1] + n);
                else
                  "circ" == t &&
                    e.arc(o[0] + s, o[1] + n, o[2], 0, 2 * Math.PI, !1);
                e.closePath();
              }),
              (f = function (e, t, i, o, s) {
                var n,
                  a,
                  r = e.getContext("2d");
                o.shadow &&
                  (r.save(),
                  "inside" == o.shadowPosition && r.clip(),
                  (a = 100 * e.width),
                  (n = 100 * e.height),
                  m(r, t, i, a, n),
                  (r.shadowOffsetX = o.shadowX - a),
                  (r.shadowOffsetY = o.shadowY - n),
                  (r.shadowBlur = o.shadowRadius),
                  (r.shadowColor = u(o.shadowColor, o.shadowOpacity)),
                  "stroke" ==
                  (a =
                    (a = o.shadowFrom) ||
                    ("outside" == o.shadowPosition ? "fill" : "stroke"))
                    ? ((r.strokeStyle = "rgba(0,0,0,1)"), r.stroke())
                    : "fill" == a &&
                      ((r.fillStyle = "rgba(0,0,0,1)"), r.fill()),
                  r.restore(),
                  "outside" == o.shadowPosition &&
                    (r.save(),
                    m(r, t, i),
                    (r.globalCompositeOperation = "destination-out"),
                    (r.fillStyle = "rgba(0,0,0,1);"),
                    r.fill(),
                    r.restore())),
                  r.save(),
                  m(r, t, i),
                  o.fill &&
                    ((r.fillStyle = u(o.fillColor, o.fillOpacity)), r.fill()),
                  o.stroke &&
                    ((r.strokeStyle = u(o.strokeColor, o.strokeOpacity)),
                    (r.lineWidth = o.strokeWidth),
                    r.stroke()),
                  r.restore(),
                  o.fade &&
                    c(e)
                      .css("opacity", 0)
                      .stop()
                      .animate({ opacity: 1 }, 300, "linear");
              }),
              function (e) {
                e.getContext("2d").clearRect(0, 0, e.width, e.height);
              })
            : ((p = function (e) {
                return c(
                  '<var style="zoom:1;overflow:hidden;display:block;width:' +
                    e.width +
                    "px;height:" +
                    e.height +
                    'px;"></var>'
                ).get(0);
              }),
              (f = function (e, t, i, o, s) {
                var n, a, r, l;
                for (l in i) i[l] = parseInt(i[l], 10);
                (n =
                  '<v:fill color="#' +
                  o.fillColor +
                  '" opacity="' +
                  (o.fill ? o.fillOpacity : 0) +
                  '" />'),
                  (a = o.stroke
                    ? 'strokeweight="' +
                      o.strokeWidth +
                      '" stroked="t" strokecolor="#' +
                      o.strokeColor +
                      '"'
                    : 'stroked="f"'),
                  (o = '<v:stroke opacity="' + o.strokeOpacity + '"/>'),
                  "rect" == t
                    ? (r = c(
                        '<v:rect name="' +
                          s +
                          '" filled="t" ' +
                          a +
                          ' style="zoom:1;margin:0;padding:0;display:block;position:absolute;left:' +
                          i[0] +
                          "px;top:" +
                          i[1] +
                          "px;width:" +
                          (i[2] - i[0]) +
                          "px;height:" +
                          (i[3] - i[1]) +
                          'px;"></v:rect>'
                      ))
                    : "poly" == t
                    ? (r = c(
                        '<v:shape name="' +
                          s +
                          '" filled="t" ' +
                          a +
                          ' coordorigin="0,0" coordsize="' +
                          e.width +
                          "," +
                          e.height +
                          '" path="m ' +
                          i[0] +
                          "," +
                          i[1] +
                          " l " +
                          i.join(",") +
                          ' x e" style="zoom:1;margin:0;padding:0;display:block;position:absolute;top:0px;left:0px;width:' +
                          e.width +
                          "px;height:" +
                          e.height +
                          'px;"></v:shape>'
                      ))
                    : "circ" == t &&
                      (r = c(
                        '<v:oval name="' +
                          s +
                          '" filled="t" ' +
                          a +
                          ' style="zoom:1;margin:0;padding:0;display:block;position:absolute;left:' +
                          (i[0] - i[2]) +
                          "px;top:" +
                          (i[1] - i[2]) +
                          "px;width:" +
                          2 * i[2] +
                          "px;height:" +
                          2 * i[2] +
                          'px;"></v:oval>'
                      )),
                  (r.get(0).innerHTML = n + o),
                  c(e).append(r);
              }),
              function (e) {
                var t = c("<div>" + e.innerHTML + "</div>");
                t.children("[name=highlighted]").remove(),
                  (e.innerHTML = t.html());
              })),
          (l = function (e) {
            for (
              var t = e.getAttribute("coords").split(","), i = 0;
              i < t.length;
              i++
            )
              t[i] = parseFloat(t[i]);
            return [e.getAttribute("shape").toLowerCase().substr(0, 4), t];
          }),
          (h = function (e, t) {
            e = c(e);
            return c.extend(
              {},
              t,
              !!c.metadata && e.metadata(),
              e.data("maphilight")
            );
          }),
          (d = function (e) {
            return (
              !!e.complete &&
              (void 0 === e.naturalWidth || 0 !== e.naturalWidth)
            );
          }),
          (s = !{}),
          (c.fn.maphilight = function (t) {
            return (
              (t = c.extend({}, c.fn.maphilight.defaults, t)),
              v ||
                s ||
                (c(window).ready(function () {
                  document.namespaces.add("v", "urn:schemas-microsoft-com:vml");
                  var e = document.createStyleSheet();
                  c.each(
                    [
                      "shape",
                      "rect",
                      "oval",
                      "circ",
                      "fill",
                      "stroke",
                      "imagedata",
                      "group",
                      "textbox",
                    ],
                    function () {
                      e.addRule(
                        "v\\:" + this,
                        "behavior: url(#default#VML); antialias:true"
                      );
                    }
                  );
                }),
                (s = !0)),
              this.each(function () {
                var s,
                  n,
                  i,
                  e,
                  a,
                  o = c(this);
                if (!d(this))
                  return window.setTimeout(function () {
                    o.maphilight(t);
                  }, 200);
                (s = c.extend(
                  {},
                  t,
                  !!c.metadata && o.metadata(),
                  o.data("maphilight")
                )),
                  (e = o.get(0).getAttribute("usemap")) &&
                    ((a = c('map[name="' + e.substr(1) + '"]')),
                    o.is('img,input[type="image"]') &&
                      e &&
                      0 < a.length &&
                      (o.hasClass("area") &&
                        ((e = o.parent()),
                        o.insertBefore(e),
                        e.remove(),
                        c(a).unbind(".maphilight")),
                      (e = c('<div class="map-background"></div>').css({
                        backgroundImage: 'url("' + this.src + '")',
                      })),
                      s.wrapClass &&
                        (!0 === s.wrapClass
                          ? e.addClass(c(this).attr("class"))
                          : e.addClass(s.wrapClass)),
                      o.before(e),
                      r && o.css("filter", "Alpha(opacity=0)"),
                      e.append(o),
                      ((n = p(this)).height = this.height),
                      (n.width = this.width),
                      c(a)
                        .bind("alwaysOn.maphilight", function () {
                          i && g(i),
                            v || c(n).empty(),
                            c(a)
                              .find("area[coords]")
                              .each(function () {
                                var e,
                                  t = h(this, s);
                                t.alwaysOn &&
                                  (!i &&
                                    v &&
                                    (((i = p(o[0])).width = o[0].width),
                                    (i.height = o[0].height),
                                    o.before(i)),
                                  (t.fade = t.alwaysOnFade),
                                  (e = l(this)),
                                  f(v ? i : n, e[0], e[1], t, ""));
                              });
                        })
                        .trigger("alwaysOn.maphilight")
                        .bind(
                          "mouseover.maphilight, focus.maphilight",
                          function (e) {
                            var i,
                              t,
                              e = e.target,
                              o = h(e, s);
                            o.neverOn ||
                              o.alwaysOn ||
                              ((t = l(e)),
                              f(n, t[0], t[1], o, "highlighted"),
                              o.groupBy &&
                                ((t = /^[a-zA-Z][\-a-zA-Z]+$/.test(o.groupBy)
                                  ? a.find(
                                      "area[" +
                                        o.groupBy +
                                        '="' +
                                        c(e).attr(o.groupBy) +
                                        '"]'
                                    )
                                  : a.find(o.groupBy)),
                                (i = e),
                                t.each(function () {
                                  var e, t;
                                  this == i ||
                                    (e = h(this, s)).neverOn ||
                                    e.alwaysOn ||
                                    ((t = l(this)),
                                    f(n, t[0], t[1], e, "highlighted"));
                                })),
                              v || c(n).append("<v:rect></v:rect>"));
                          }
                        )
                        .bind(
                          "mouseout.maphilight, blur.maphilight",
                          function (e) {
                            g(n);
                          }
                        ),
                      o.before(n),
                      o.addClass("area")));
              })
            );
          }),
          (c.fn.maphilight.defaults = {
            fill: !0,
            fillColor: "216260",
            fillOpacity: 0.3,
            stroke: !0,
            strokeColor: "ffdb8f",
            strokeOpacity: 1,
            strokeWidth: 5,
            fade: !0,
            alwaysOn: !1,
            neverOn: !1,
            groupBy: !1,
            wrapClass: !1,
            shadow: !0,
            shadowX: 5,
            shadowY: 5,
            shadowRadius: 10,
            shadowColor: "000000",
            shadowOpacity: 0.8,
            shadowPosition: "outside",
            shadowFrom: !1,
          }))
        : (c.fn.maphilight = function () {
            return this;
          });
  });
var timeupdate = 0,
  supportsVideo = !!document.createElement("video").canPlayType,
  inlineVideo = document.getElementById("inline-video"),
  youtubeVideo = document.getElementById("youtube-video"),
  BgVideo = document.querySelector(".bg-video"),
  videoFull = document.querySelector(".video-cover"),
  controlYoutube = document.querySelector(".control-youtube"),
  videoControls = document.querySelector(".controls"),
  playBack = document.querySelector(".playback-button"),
  playbackAnimation = document.querySelector(".player-vid"),
  videoTime = document.querySelector(".video-time"),
  timeElapsed = document.querySelector(".time-elapsed"),
  duration = document.querySelector(".duration"),
  progressBar = document.querySelector(".progressbar"),
  Seek = document.querySelector(".seek"),
  volumeButton = document.querySelector(".volume-button"),
  volumeMute = document.querySelector(".volume-mute"),
  volumeHigh = document.querySelector(".volume-high"),
  fullscreenButton = document.querySelector(".fullscreen-button"),
  playIcon,
  pauseIcon,
  playAni,
  pauseAni,
  goFullscreen,
  exitFullscreen,
  IDscript,
  script,
  youTubeUrl,
  youTubeId,
  regExp,
  match,
  SRC,
  SRC,
  timex,
  show;
function formatTime(e) {
  e = Math.round(e);
  var t = Math.floor(e / 60),
    e = e - 60 * t;
  return t + ":" + (e = e < 10 ? "0" + e : e);
}
function getTimeVideo() {
  var e;
  (e = youtubeVideo
    ? Math.round(player.getDuration())
    : Math.round(inlineVideo.duration)),
    Seek.setAttribute("max", e),
    progressBar.setAttribute("max", e);
}
function animatePlayback() {
  playbackAnimation.animate(
    [
      { opacity: 1, transform: "scale(1)" },
      { opacity: 0, transform: "scale(1.3)" },
    ],
    { duration: 500 }
  );
}
function toggleFullScreen() {
  document.fullscreenElement
    ? document.exitFullscreen()
    : document.webkitFullscreenElement
    ? document.webkitExitFullscreen()
    : videoFull.webkitRequestFullscreen
    ? videoFull.webkitRequestFullscreen()
    : videoFull.requestFullscreen();
}
function updateFullscreenButton() {
  document.fullscreenElement
    ? (fullscreenButton.setAttribute("data-state", "cancel-fullscreen"),
      videoFull.classList.add("full-frame"),
      document.body.classList.add("no-scroll", "fullscreen"),
      goFullscreen.classList.add("display-none"),
      exitFullscreen.classList.remove("display-none"))
    : (fullscreenButton.setAttribute("data-state", "go-fullscreen"),
      videoFull.classList.remove("full-frame"),
      document.body.classList.remove("no-scroll", "fullscreen"),
      goFullscreen.classList.remove("display-none"),
      exitFullscreen.classList.add("display-none"));
}
function hideControls() {
  if (youtubeVideo) {
    if (YT.PlayerState.PAUSED) return;
  } else if (inlineVideo.paused) return;
  videoControls.classList.add("hide");
}
function showControls() {
  videoControls.classList.remove("hide"),
    clearInterval(timeX),
    (timeX = setInterval(function () {
      Mobile.matches || videoControls.classList.add("hide");
    }, 5e3));
}
function StopPlay(e) {
  youtubeVideo
    ? (YT.PlayerState.PAUSED && YT.PlayerState.ENDED) || player.pauseVideo()
    : (inlineVideo.paused && inlineVideo.ended) || inlineVideo.pause();
}
function StartPlay(e) {
  BgVideo.classList.add("hide"),
    youtubeVideo
      ? (YT.PlayerState.PAUSED || YT.PlayerState.ENDED) && player.playVideo()
      : (inlineVideo.paused || inlineVideo.ended) && inlineVideo.play();
}
function togglePlay() {
  "play" == playBack.getAttribute("data-state")
    ? (youtubeVideo ? player.playVideo() : inlineVideo.play(),
      playBack.setAttribute("data-state", "pause"),
      playIcon.classList.add("display-none"),
      pauseIcon.classList.remove("display-none"),
      playAni.classList.add("display-none"),
      pauseAni.classList.remove("display-none"))
    : (youtubeVideo ? player.pauseVideo() : inlineVideo.pause(),
      playBack.setAttribute("data-state", "play"),
      playIcon.classList.remove("display-none"),
      pauseIcon.classList.add("display-none"),
      playAni.classList.remove("display-none"),
      pauseAni.classList.add("display-none"));
}
function toggleMute() {
  "unmute" == volumeButton.getAttribute("data-state")
    ? (youtubeVideo ? player.unMute() : (inlineVideo.muted = !1),
      volumeButton.setAttribute("data-state", "mute"),
      volumeMute.classList.add("display-none"),
      volumeHigh.classList.remove("display-none"))
    : (youtubeVideo ? player.mute() : (inlineVideo.muted = !0),
      volumeButton.setAttribute("data-state", "unmute"),
      volumeMute.classList.remove("display-none"),
      volumeHigh.classList.add("display-none"));
}
function updateTimerDisplay() {
  youtubeVideo
    ? ((timeElapsed.innerHTML = formatTime(player.getCurrentTime())),
      (duration.innerHTML = formatTime(player.getDuration())))
    : ((timeElapsed.innerHTML = formatTime(inlineVideo.currentTime)),
      (duration.innerHTML = formatTime(inlineVideo.duration)));
}
function updateProgress() {
  youtubeVideo
    ? ((Seek.value = Math.floor(player.getCurrentTime())),
      (progressBar.value = Math.floor(player.getCurrentTime())))
    : ((Seek.value = Math.floor(inlineVideo.currentTime)),
      (progressBar.value = Math.floor(inlineVideo.currentTime)));
}
function trackSkip(e) {
  e = e.target.dataset.seek || e.target.value;
  youtubeVideo ? player.seekTo(e) : (inlineVideo.currentTime = e),
    (progressBar.value = e),
    (Seek.value = e);
}
function keyboardShortcuts(e) {
  switch (e.key) {
    case "k":
      togglePlay(), animatePlayback();
      break;
    case "m":
      toggleMute();
      break;
    case "f":
      toggleFullScreen();
  }
}
function onYouTubePlayerAPIReady() {
  player = new YT.Player("VYT", {
    events: { onReady: onPlayerReady, onStateChange: onPlayerStateChange },
  });
}
function onPlayerStateChange(e) {
  switch (e.data) {
    case YT.PlayerState.PLAYING:
      clearInterval(timeupdate),
        (timeupdate = setInterval(function () {
          updateTimerDisplay(), updateProgress();
        }, 300));
      break;
    case YT.PlayerState.PAUSED:
    case YT.PlayerState.ENDED:
  }
}
function onPlayerReady(e) {
  e.target.mute();
  var t,
    e = youtubeVideo.querySelector("iframe");
  player.getPlayerState() &&
    ((t = player.getVideoData().title), e.setAttribute("title", t)),
    getTimeVideo(),
    controlVideo(),
    setTimeout(function () {
      player.pauseVideo(),
        updateTimerDisplay(),
        updateProgress(),
        videoTime.classList.remove("display-none");
    }, 300);
}
function controlVideo() {
  Seek.addEventListener("input", trackSkip),
    playBack.addEventListener("click", togglePlay),
    volumeButton.addEventListener("click", toggleMute),
    fullscreenButton.addEventListener("click", toggleFullScreen),
    videoFull.addEventListener("fullscreenchange", updateFullscreenButton),
    videoFull.addEventListener("mouseenter", showControls),
    videoFull.addEventListener("mousemove", showControls),
    videoFull.addEventListener("mouseleave", hideControls),
    videoControls.addEventListener("mouseenter", showControls),
    videoControls.addEventListener("mousemove", showControls),
    videoControls.addEventListener("mouseleave", hideControls),
    document.addEventListener("keyup", keyboardShortcuts);
}
playBack &&
  ((playIcon = playBack.querySelector(".play-icon")),
  (pauseIcon = playBack.querySelector(".pause-icon"))),
  playbackAnimation &&
    ((playAni = playbackAnimation.querySelector(".play-icon")),
    (pauseAni = playbackAnimation.querySelector(".pause-icon"))),
  fullscreenButton &&
    ((goFullscreen = fullscreenButton.querySelector(".fullscreen-icon")),
    (exitFullscreen = fullscreenButton.querySelector(".fullscreen-exit-icon"))),
  youtubeVideo &&
    ((IDscript = document.getElementById("youtube_js")),
    IDscript ||
      ((script = document.createElement("script")),
      (script.id = "youtube_js"),
      (script.src = "https://www.youtube.com/iframe_api"),
      document.body.appendChild(script)),
    youtubeVideo &&
      !IDscript &&
      ((youTubeUrl = youtubeVideo.getAttribute("data-embed")),
      (regExp =
        /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/),
      (match = youTubeUrl.match(regExp)),
      (youTubeId =
        match && 11 == match[2].length ? match[2] : "no video found"),
      (SRC = Mobile.matches
        ? '<iframe id="VYT" title="video" src="https://www.youtube.com/embed/' +
          youTubeId +
          "?autoplay=1&enablejsapi=1&controls=1&loop=1&playsinline=1&color=white&rel=0&cc_load_policy=1&playlist=" +
          youTubeId +
          '" frameborder="0"  allow="autoplay" allowfullscreen></iframe>'
        : '<iframe id="VYT" title="video" src="https://www.youtube.com/embed/' +
          youTubeId +
          "?autoplay=1&enablejsapi=1&controls=0&loop=1&playsinline=1&color=white&rel=0&cc_load_policy=1&playlist=" +
          youTubeId +
          '" frameborder="0"  allow="autoplay" allowfullscreen></iframe>'),
      (youtubeVideo.innerHTML = SRC),
      youtubeVideo.addEventListener("click", togglePlay),
      youtubeVideo.addEventListener("click", animatePlayback),
      youtubeVideo.addEventListener("onStateChange", updateTimerDisplay),
      youtubeVideo.addEventListener("onStateChange", updateProgress))),
  inlineVideo &&
    (Mobile.matches
      ? ((inlineVideo.controls = !0),
        videoControls.classList.add("display-none"))
      : ((inlineVideo.controls = !1),
        videoControls.classList.remove("display-none")),
    inlineVideo.addEventListener("timeupdate", updateTimerDisplay),
    inlineVideo.addEventListener("timeupdate", updateProgress),
    inlineVideo.addEventListener("click", togglePlay),
    inlineVideo.addEventListener("click", animatePlayback),
    inlineVideo.addEventListener("loadedmetadata", getTimeVideo),
    (inlineVideo.onloadedmetadata = function () {
      controlVideo(),
        setTimeout(function () {
          updateTimerDisplay(),
            updateProgress(),
            StopPlay(),
            videoTime.classList.remove("display-none");
        }, 300);
    })),
  !(function (e) {
    var n = { on: e.fn.on, bind: e.fn.bind };
    e.each(n, function (t) {
      e.fn[t] = function () {
        var i,
          e = [].slice.call(arguments),
          o = e.pop(),
          s = e.pop();
        return (
          e.push(function () {
            var e = this,
              t = arguments;
            clearTimeout(i),
              (i = setTimeout(function () {
                s.apply(e, [].slice.call(t));
              }, o));
          }),
          n[t].apply(this, isNaN(o) ? arguments : e)
        );
      };
    });
  })(jQuery);
var News = 0,
  Details = 0,
  doWheel = !0,
  doTouch = !0,
  windscroll = $(document).scrollTop(),
  timer;
function NavClick() {
  TweenLite.set($(".nav li"), { x: "150%", opacity: 0 }),
    $(".nav-click").on("click", function () {
      return (
        $(".show-box-pic").hasClass("showup") &&
          $(".show-box-pic").removeClass("showup"),
        $(".nav-click").hasClass("active")
          ? ($(".navigation").scrollTop(0),
            $(".nav-click").removeClass("active"),
            $(".overlay-menu, .navigation").removeClass("show"),
            $("html, body").removeClass("no-scroll"),
            $(".video-full, .youtube-video iframe").length &&
              $(".home-video").hasClass("show-text") &&
              StartPlay(),
            TweenLite.set($(".nav li"), { x: "150%", opacity: 0 }),
            clearTimeout(timer))
          : ($(".navigation").scrollTop(0),
            $(".nav-click").addClass("active"),
            $(".overlay-menu, .navigation").addClass("show"),
            $("html, body").addClass("no-scroll"),
            $(".video-full, .youtube-video iframe").length && StopPlay(),
            clearTimeout(timer),
            $(".nav li").each(function (e, t) {
              var i = $(this);
              timer = setTimeout(function () {
                TweenLite.to($(i), 0.6, {
                  x: "0%",
                  opacity: 1,
                  delay: 0.3,
                  ease: Quad.easeOut,
                });
              }, 100 * (e + 1));
            })),
        $(".subscribe").hasClass("active") &&
          $(".register-form .close").trigger("click"),
        !1
      );
    }),
    $(".subscribe").on("click", function () {
      return (
        $(".show-box-pic").hasClass("showup") &&
          $(".show-box-pic").removeClass("showup"),
        $(".nav-click").hasClass("active") && $(".nav-click").trigger("click"),
        document.getElementById("register").reset(),
        $("html, body").addClass("no-scroll"),
        $(".register-form").scrollTop(0),
        $(".subscribe").addClass("active"),
        $(".register-form").addClass("show"),
        $(".require-col")
          .children()
          .each(function (e) {
            var t = $(this);
            $(t).addClass("show");
          }),
        $(".video-full, .youtube-video iframe").length && StopPlay(),
        !1
      );
    }),
    $(".close, .overlay-form").on("click", function () {
      return (
        $("html, body").removeClass("no-scroll"),
        $(".register-form").scrollTop(0),
        $(".subscribe").removeClass("active"),
        $(".register-form, .close").removeClass("show"),
        $(
          ".register-form .title-main, .register-form .require-col .input-text, .register-form .input-area, .register-form .input-but"
        ).removeClass("show"),
        $(".video-full, .youtube-video iframe").length &&
          $(".home-video").hasClass("show-text") &&
          StartPlay(),
        !1
      );
    }),
    $(".overlay-menu, .navigation span").on("click", function () {
      $(".nav-click").hasClass("active") && $(".nav-click").trigger("click");
    });
}
function BoxSlide() {
  var i = $(".group-central").length,
    o = $(".group-central").index(),
    s = !1;
  function e() {
    (s = !0),
      TweenLite.set($(".group-central"), { zIndex: "" }),
      TweenLite.set($(".slogan h2 span"), { opacity: 0 }),
      $(".slogan h2 span").css({ display: "none" }),
      $(".slogan h3").css({ display: "none" }),
      $(".footer").removeClass("end"),
      $(".box-nav li").removeClass("current"),
      $(".num").removeClass("scalelarge"),
      $(
        ".go-top, .pointer-map, .map-img, .mouse-wheel, .pattern-bg, .block-title"
      ).removeClass("show"),
      $(".slogan h3").removeClass("fadeinup"),
      $("#home-page").length
        ? $(".wheel").removeClass("show")
        : $(".wheel").addClass("show"),
      0 < timer && (clearTimeout(timer), (timer = 0)),
      $(".dot-num").removeClass("show"),
      $(".video-full, .youtube-video iframe").length && StopPlay(),
      $(".logo").removeClass("normal"),
      $(".show-box-pic").removeClass("showup"),
      $(".scrollA").length &&
        ($(".scrollA").scrollTop(0), $(".scrollA").getNiceScroll().remove());
  }
  function t() {
    var e, t, i;
    $(".group-central").removeClass("show-text"),
      $(".group-central").eq(o).addClass("show-text"),
      $(".box-nav li").eq(o).addClass("current"),
      $("#home-page").length &&
        ($(".home-banner").hasClass("show-text")
          ? (clearTimeout(timer),
            $(".wheel, .box-nav, .header, .footer").removeClass("show"),
            $(".mouse-wheel, .logo-center").addClass("show"),
            $(".slogan h2 span").css({ display: "inline", opacity: 0 }),
            $(".slogan h3").css({ display: "block" }),
            (timer = setTimeout(function () {
              $(".logo-center").addClass("go-up"), AniTitle();
            }, 1e3)))
          : ($(".wheel, .header, .footer").addClass("show"),
            $(".mouse-wheel, .logo-center").removeClass("show go-up"),
            $(".slogan h2 span").css({ display: "none", opacity: 0 }),
            $(".slogan h3").css({ display: "none" }),
            setTimeout(function () {
              $(".box-nav").addClass("show");
            }, 500))),
      $(".home-intro, .about-intro, .about-project").hasClass("show-text") &&
        $(".logo").addClass("normal"),
      $(".video-full, .youtube-video iframe").length &&
        $(".home-video").hasClass("show-text") &&
        (clearTimeout(timer),
        (timer = setTimeout(function () {
          StartPlay();
        }, 300))),
      $(".home-location, .location").hasClass("show-text") &&
        setTimeout(function () {
          $(".map-img, .pointer-map").addClass("show");
        }, 500),
      $(".group-central").hasClass("show-text") &&
        $(".show-text .pattern-bg").addClass("show"),
      $(".show-text .scrollA").length &&
        setTimeout(function () {
          ScrollNiceA();
        }, 1500),
      $("#facilities-page").length &&
        $(".group-central").hasClass("show-text") &&
        $(".show-text .all-dot-top")
          .children()
          .each(function (e) {
            var t = $(this);
            timer = setTimeout(function () {
              $(t).addClass("show");
            }, 100 * (e + 1));
          }),
      $(".group-central").hasClass("show-text") &&
        $(".slide-item.active .num").each(function (e) {
          var t = $(this);
          timer = setTimeout(function () {
            $(t).addClass("scalelarge");
          }, 30 * (e + 1));
        }),
      $(".masterplan").hasClass("show-text") &&
        setTimeout(function () {
          $(".block-title").addClass("show");
        }, 1500),
      $(".group-central:last-child").hasClass("show-text") &&
        ($(".wheel").removeClass("show"), $(".go-top").addClass("show")),
      $("#about-page, #facilities-page,  #library-page, #apartment-page")
        .length &&
        ((i = $(".box-nav li, .sub-nav li")
          .eq(o)
          .find("button")
          .attr("data-href")),
        (e = $(".box-nav li, .sub-nav li")
          .eq(o)
          .find("button")
          .attr("data-title")),
        (t = $(".box-nav li, .sub-nav li")
          .eq(o)
          .find("button")
          .attr("data-keyword")),
        changeUrl(
          i,
          e,
          (i = $(".box-nav li, .sub-nav li")
            .eq(o)
            .find("button")
            .attr("data-description")),
          t,
          $(".box-nav li, .sub-nav li").eq(o).find("button").attr("data-page"),
          e,
          i
        )),
      setTimeout(function () {
        TweenLite.set($(".group-central").not($(".group-central")[o]), {
          y: "100%",
        }),
          (s = !1),
          $(".group-central.show-text").find(".map-box").length &&
            $(".put-show").trigger("click");
      }, 1e3);
  }
  function n() {
    e(),
      TweenLite.fromTo(
        $(".group-central")[o],
        0.8,
        { zIndex: 2 },
        {
          y: "0%",
          ease: Quad.easeOut,
          onComplete: function () {
            t();
          },
        }
      );
  }
  function a() {
    e(),
      TweenLite.fromTo(
        $(".group-central")[o],
        0.8,
        { y: "-100%", zIndex: 2 },
        {
          y: "0%",
          ease: Quad.easeOut,
          onComplete: function () {
            t();
          },
        }
      );
  }
  TweenLite.set($(".group-central").not($(".group-central")[o]), { y: "100%" }),
    Mobile.matches ||
      $("body").hasClass("fullscreen") ||
      ($(".box-slider:not(.single)").on("mousewheel", function (e) {
        var t;
        !1 === s &&
          (t = Math.max(
            -1,
            Math.min(1, e.wheelDelta || -e.deltaY || -e.detail)
          )),
          Mobile.matches ||
            $("body").hasClass("fullscreen") ||
            (null != $(".group-central")[o] && 1 === parseInt(t)
              ? $(".box-slider").hasClass("single") ||
                (i - 1 <= o ? (o = 0) : o++, n())
              : null == $(".group-central")[o] ||
                -1 !== parseInt(t) ||
                $(".box-slider").hasClass("single") ||
                (o <= 0 ? (o = i - 1) : o--, a()));
      }),
      $(".box-slider:not(.single)")
        .on("swipeup", function (e, t) {
          doTouch &&
            ((doTouch = !1),
            Mobile.matches ||
              $("body").hasClass("fullscreen") ||
              ($(".box-nav li.current").next().trigger("click"),
              $(".sub-nav li.current").next().trigger("click"),
              setTimeout(turnWheelTouch, 500)));
        })
        .on("swipedown", function (e) {
          doTouch &&
            ((doTouch = !1),
            Mobile.matches ||
              $("body").hasClass("fullscreen") ||
              ($(".box-nav li.current").prev().trigger("click"),
              $(".sub-nav li.current").prev().trigger("click"),
              setTimeout(turnWheelTouch, 500)));
        })),
    $(".box-nav li").on("click", function () {
      var e = $(this).index();
      return (
        s || (!s && o < e ? ((o = e), n()) : !s && e < o && ((o = e), a())), !1
      );
    }),
    setTimeout(function () {
      $(".group-central:first-child").addClass("show-text"),
        $(".box-nav li:first-child").addClass("current"),
        $(".show-text .scrollA").length && ScrollNiceA(),
        $(".home-banner").hasClass("show-text") &&
          ($(".header, .footer").removeClass("show"),
          $(".logo-center").addClass("show"),
          setTimeout(function () {
            $(".logo-center").addClass("go-up"), AniTitle();
          }, 1500)),
        $(".home-intro, .about-intro, .about-project").hasClass("show-text") &&
          $(".logo").addClass("normal"),
        $("#facilities-page").length &&
          $(".group-central").hasClass("show-text") &&
          $(".show-text .all-dot-top")
            .children()
            .each(function (e) {
              var t = $(this);
              timer = setTimeout(function () {
                $(t).addClass("show");
              }, 100 * (e + 1));
            });
    }, 500),
    setTimeout(function () {
      $(".masterplan").hasClass("show-text") &&
        $(".block-title").addClass("show");
    }, 2500),
    setTimeout(function () {
      $("#library-page").length &&
        $(".group-central").hasClass("show-text") &&
        $(".show-text .pattern-bg").addClass("show");
    }, 1e3),
    $(".wheel").on("click", function () {
      return $(".box-nav li.current").next().trigger("click"), !1;
    }),
    Mobile.matches ||
      (timer = setTimeout(function () {
        $(".home-banner").hasClass("show-text") &&
          $(".mouse-wheel").trigger("click");
      }, 7e3));
}
function Disable() {
  $(".box-slider").on("mousewheel", function () {
    return !1;
  });
}
function Enable() {
  $(".box-slider").on("mousewheel", function () {
    return !0;
  });
}
function SlidePicture() {
  $(".block-slider").length &&
    !Mobile.matches &&
    $(".block-slider").each(function (e, a) {
      $(a).parent().find(".sub-menu li:first").addClass("current");
      var r = $(a).parent().find(".sub-menu");
      $(a).BTQSlider({
        margin: 0,
        smartSpeed: 600,
        items: 1,
        nav: !1,
        dots: !1,
        responsiveRefreshRate: 150,
      }),
        $(a).on("translate.btq.slidebox", function (e) {
          $(".num").removeClass("scalelarge"),
            $(r).find("li").removeClass("current");
        }),
        $(a).on("translated.btq.slidebox", function (e) {
          var t = $(a).find(".slide-item.active").index(),
            i =
              ($(r).find("li").eq(t).addClass("current"),
              $(r).find("li").eq(t).find("button").attr("data-href")),
            o = $(r).find("li").eq(t).find("button").attr("data-title"),
            s = $(r).find("li").eq(t).find("button").attr("data-keyword"),
            n = $(r).find("li").eq(t).find("button").attr("data-description");
          changeUrl(
            i,
            o,
            n,
            s,
            $(r).find("li").eq(t).find("button").attr("data-name"),
            o,
            n
          ),
            $(a)
              .find(".slide-item.active .num")
              .each(function (e) {
                var t = $(this);
                timer = setTimeout(function () {
                  $(t).addClass("scalelarge");
                }, 30 * (e + 1));
              });
        });
    }),
    $(".slide-library").length &&
      $(".slide-library").each(function (e, t) {
        var i;
        (i = 1 < $(t).find(".pic-inner").length),
          $(t)
            .on("initialized.btq.slidebox", function () {
              $(".slide-item.active").addClass("hover");
            })
            .BTQSlider({
              items: 1,
              margin: 50,
              smartSpeed: 800,
              mouseDrag: !1,
              loop: i,
              nav: !0,
              dots: !0,
              center: !0,
              dotNum: !0,
              responsiveRefreshRate: 150,
              responsive: {
                0: { nav: !1, margin: 5, smartSpeed: 500 },
                600: { nav: !1, margin: 10, smartSpeed: 500 },
                1e3: { nav: !1, margin: 30, smartSpeed: 500 },
                1100: { nav: !0, margin: 50 },
              },
            }),
          $(t).on("translate.btq.slidebox", function (e) {
            $(t).find(".slide-item").removeClass("hover");
          }),
          $(t).on("translated.btq.slidebox", function (e) {
            $(t).find(".slide-item.active").addClass("hover");
          }),
          $(".slide-item:not(.active)").on("click", function (e) {
            e.preventDefault(),
              Mobile.matches || $(t).trigger("next.btq.slidebox");
          });
      });
}
function VideoLoad(e, n) {
  $.ajax({
    url: e,
    cache: !1,
    success: function (e) {
      $(".allvideo").append(e);
      var t;
      $("#view-video").length;
      {
        function i() {
          t.play();
        }
        function o() {
          t.pause();
        }
        $("#view-video").length && (t = document.getElementById("view-video"));
      }
      function s(e) {
        Mobile.matches && (e.target.mute(), e.target.playVideo());
      }
      void 0 !== n
        ? ($(".video-wrap").append(n),
          $(".loadx").fadeOut(500, "linear", function () {
            new YT.Player("VYT", { events: { onReady: s } }),
              $(".loadx").remove();
          }))
        : $(".loadx").fadeOut(400, "linear", function () {
            $("#view-video").length && i(), $(".loadx").remove();
          }),
        $(".close-video").addClass("show"),
        $(".close-video").on("click", function () {
          $("#view-video").length && o(),
            $(".allvideo").fadeOut(500, "linear", function () {
              var e;
              $(".overlay-dark, .close-video").removeClass("show"),
                $(".allvideo .video-list").remove(),
                $("html, body").removeClass("no-scroll"),
                $("body").hasClass("scroll") && ScrollBody(),
                $(".to-scrollV").length &&
                  ((e = $(".to-scrollV").offset().top),
                  Mobile.matches && $("html, body").scrollTop(e),
                  $(".to-scrollV").removeClass("to-scrollV"));
            });
        });
    },
  });
}
function AlbumLoad(e, t) {
  $.ajax({
    url: e,
    cache: !1,
    success: function (e) {
      function t() {
        clearTimeout(timex),
          $(".pic-name").removeClass("move"),
          $(".pic-name h3").children().children().removeClass("move"),
          $(".selected").find(".pic-name").addClass("move"),
          $(".move h3")
            .children()
            .children()
            .each(function (e) {
              var t = $(this);
              setTimeout(function () {
                $(t).addClass("move");
              }, 50 * (e + 1));
            });
      }
      Mobile.matches ||
        ($(".slide-slidebox").length &&
          $(".slide-slidebox").trigger("stop.btq.autoplay")),
        $(".slide-video-playing").length && $(".pause-button").trigger("click"),
        $(".all-album").append(e),
        1 < $(".all-album .album-load").length &&
          $(".all-album .album-load").last().remove(),
        $(".pic-name > h3")
          .lettering("words")
          .children("span")
          .lettering()
          .children("span")
          .lettering(),
        $(".album-center")
          .on("initialized.btq.slidebox", function () {
            $(".container-zoom").each(function (e, t) {
              new PinchZoom.default(t, { draggableUnzoomed: !1 });
            }),
              $(".album-center")
                .find(".slide-item.active")
                .addClass("selected"),
              t();
          })
          .BTQSlider({
            items: 1,
            margin: 0,
            smartSpeed: 600,
            loop: !1,
            dots: !0,
            nav: !0,
            responsiveRefreshRate: 150,
          })
          .on("changed.btq.slidebox", function (e) {
            var t, i;
            $(".thumbs").length &&
              ((t = (e = e).item.Count - 1),
              (e = e.item.index),
              t < (e = e < 0 ? t : e) && (e = 0),
              $(".thumbs")
                .find(".slide-item")
                .removeClass("current")
                .eq(e)
                .addClass("current"),
              (t = $(".thumbs").find(".slide-item.active").length - 1),
              (i = $(".thumbs").find(".slide-item.active").first().index()),
              $(".thumbs").find(".slide-item.active").last().index() - 1 <= e &&
                $(".thumbs").data("btq.slidebox").to(e, 300, !0),
              e <= i &&
                $(".thumbs")
                  .data("btq.slidebox")
                  .to(e - t, 300, !0));
          })
          .on("translate.btq.slidebox", function (e) {
            $(".album-center").find(".slide-item").removeClass("selected");
          })
          .on("translated.btq.slidebox", function (e) {
            $(".album-center").find(".slide-item.active").addClass("selected"),
              t();
          }),
        $(".thumbs")
          .on("initialized.btq.slidebox", function () {
            var e = $(".thumbs").find(".slide-item").length;
            600 <= $(window).width()
              ? e <= 6
                ? $(".thumbs").addClass("center-slidebox")
                : $(".thumbs").removeClass("center-slidebox")
              : e <= 3
              ? $(".thumbs").addClass("center-slidebox")
              : $(".thumbs").removeClass("center-slidebox"),
              $(".thumbs").find(".slide-item").eq(0).addClass("current");
          })
          .BTQSlider({
            margin: 5,
            smartSpeed: 300,
            dots: !1,
            nav: !1,
            responsiveRefreshRate: 100,
            responsive: {
              0: { items: 3, slideBy: 3 },
              600: { items: 6, slideBy: 6 },
            },
          }),
        $(".thumbs").on("click", ".slide-item", function (e) {
          e.preventDefault();
          e = $(this).index();
          $(".album-center").data("btq.slidebox").to(e, 600, !0);
        }),
        $(".all-album").on("mousewheel", ".album-center", function (e) {
          if (0 < e.deltaY) {
            if (!doWheel) return;
            (doWheel = !1),
              $(".album-center").trigger("prev.btq.slidebox"),
              setTimeout(turnWheelTouch, 500);
          } else {
            if (!doWheel) return;
            (doWheel = !1),
              $(".album-center").trigger("next.btq.slidebox"),
              setTimeout(turnWheelTouch, 500);
          }
          e.preventDefault();
        }),
        $(".album-load").animate({ opacity: 1 }, 100, "linear", function () {
          $(".loadx").fadeOut(400, "linear", function () {
            $(".loadx").remove();
          });
        }),
        $(".close-album").on("click", function () {
          return (
            $(".all-album").fadeOut(500, "linear", function () {
              $(".overlay-dark").removeClass("show"), $(".album-load").remove();
            }),
            $("html, body").removeClass("no-scroll"),
            !1
          );
        });
    },
  });
}
function ApartmentLoad(e, t, i, o) {
  $.ajax({
    url: e,
    cache: !1,
    success: function (e) {
      $(".load-apartment").append(e),
        $(".slide-pic-nav").length ||
          ($(".load-apartment").append(
            '<div class="slide-pic-nav"><div class="next-pic"></div><div class="prev-pic"></div></div>'
          ),
          $(".slide-pic-nav").fadeIn(400, "linear"),
          $(".slide-pic-nav").addClass("show")),
        1 < $(".load-apartment .house-detail").length &&
          $(".load-apartment .house-detail").last().remove(),
        $(".title-tel h2").length
          ? $(".title-tel h2").text(i)
          : $(".house-des").addClass("white-color"),
        $(".title-box h2 strong").text(t),
        $(".name-block").text(o),
        $(".keyplan span").text(t),
        $(".scale-pic").addClass("pinch-zoom"),
        $(".pinch-zoom").each(function (e, t) {
          new PinchZoom.default(t, { draggableUnzoomed: !1 });
        }),
        LoadNext($(".house-text.current")),
        $(".loadx")
          .stop()
          .fadeOut(400, "linear", function () {
            $(".bg-house").removeClass("out").addClass("show"),
              $(".house-detail").addClass("show-house"),
              $(".go-back").addClass("show"),
              $(".loadx").remove();
          }),
        $(".go-back").on("click", function () {
          var e, t, i, o, s;
          return (
            (s = Mobile.matches
              ? ((e = $(".nav li.current a").attr("href")),
                (t = $(".nav li.current a").attr("data-title")),
                (i = $(".nav li.current a").attr("data-keyword")),
                (o = $(".nav li.current a").attr("data-description")),
                $(".nav li.current a").attr("data-name"))
              : ((e = $(
                  ".group-central.show-text .sub-menu li.current button"
                ).attr("data-href")),
                (t = $(
                  ".group-central.show-text .sub-menu li.current button"
                ).attr("data-title")),
                (i = $(
                  ".group-central.show-text .sub-menu li.current button"
                ).attr("data-keyword")),
                (o = $(
                  ".group-central.show-text .sub-menu li.current button"
                ).attr("data-description")),
                $(".group-central.show-text .sub-menu li.current button").attr(
                  "data-name"
                ))),
            changeUrl(e, t, o, i, s, t, o),
            $(".logo").removeClass("center"),
            $(".logo").removeAttr("style"),
            $(".house-text.current").parent().removeClass("on-slide"),
            $(".house-text").removeClass("current"),
            $(".load-apartment")
              .stop()
              .fadeOut(500, "linear", function () {
                $(".overlay-dark").removeClass("show"),
                  $(".overlay-dark").one(
                    "webkitAnimationEnd animationend",
                    function () {
                      $(this).removeClass("solid");
                    }
                  ),
                  $(".right-header")
                    .addClass("align-right")
                    .removeClass("align-left"),
                  $(".bg-house").removeClass("out show"),
                  $(".go-back, .slide-pic-nav").removeClass("show"),
                  $(".nav-click").removeClass("hide"),
                  $(".house-detail, .slide-pic-nav").remove(),
                  $("html, body").removeClass("no-scroll");
              }),
            !1
          );
        });
    },
  });
}
function checkNum(e, t) {
  t = $(".on-slide .house-text").index(t);
  t == e - 1
    ? $(".next-pic").addClass("disabled")
    : t <= 0
    ? $(".prev-pic").addClass("disabled")
    : ($(".next-pic").removeClass("disabled"),
      $(".prev-pic").removeClass("disabled"));
}
function LoadNext(e) {
  var t = $(".on-slide").find(".house-text").length,
    i = $(".on-slide .house-text.current");
  checkNum(t, i),
    $(".next-pic").on("click", function () {
      return (
        $(".bg-house").removeClass("show").addClass("out"),
        $(".house-detail").addClass("moveleft"),
        $(i).next().trigger("click"),
        !1
      );
    }),
    $(".prev-pic").on("click", function () {
      return (
        $(".bg-house").removeClass("show").addClass("out"),
        $(".house-detail").addClass("moveright"),
        $(i).prev().trigger("click"),
        !1
      );
    }),
    $(".load-apartment")
      .on("swipeleft", function (e, t) {
        if (!$(".next-pic").hasClass("disabled"))
          return (
            $(".bg-house").removeClass("show").addClass("out"),
            $(".house-detail").addClass("moveleft"),
            $(i).next().trigger("click"),
            !1
          );
      })
      .on("swiperight", function (e) {
        if (!$(".prev-pic").hasClass("disabled"))
          return (
            $(".bg-house").removeClass("show").addClass("out"),
            $(".house-detail").addClass("moveright"),
            $(i).prev().trigger("click"),
            !1
          );
      }),
    Mobile.matches ||
      $("body").on("mousewheel", ".load-apartment", function (e) {
        0 < e.deltaY
          ? Mobile.matches ||
            $(".prev-pic").hasClass("disabled") ||
            ($(".bg-house").removeClass("show").addClass("out"),
            $(".house-detail").addClass("moveright"),
            $(i).prev().trigger("click"))
          : Mobile.matches ||
            $(".next-pic").hasClass("disabled") ||
            ($(".bg-house").removeClass("show").addClass("out"),
            $(".house-detail").addClass("moveleft"),
            $(i).next().trigger("click"));
      });
}
function actionFn() {
  dataLayer.push({
    event: "sendDynamicGoal",
    dynamicGoal: "clickcallbutton",
    dynamicGoalValue: 1e6,
  });
}
function popupLoad(e) {
  $.ajax({
    url: e,
    cache: !1,
    success: function (e) {
      $(".details-content").remove(),
        $("body").append(e),
        $("form").length && FocusText(),
        Mobile.matches &&
          ($(".details-text img").addClass("zoom-pic"), ZoomPic()),
        $(".details-content")
          .stop()
          .animate({ opacity: 1 }, 500, "linear", function () {
            $(".details-content").scrollTop(0),
              $(".details-center").addClass("fadeinup"),
              $(".loadx").fadeOut(400, "linear", function () {
                $(".loadx").remove();
              });
          }),
        $(".close-popup, .details-content span").on("click", function () {
          return (
            $(".details-content").animate(
              { opacity: 0 },
              500,
              "linear",
              function () {
                $(".details-content").remove(),
                  $(".overlay-dark").removeClass("show"),
                  $("html, body").removeClass("no-scroll");
              }
            ),
            !1
          );
        });
    },
  });
}
function NewsLoad(e, t) {
  $(".news-text").length && $(".news-text").remove(),
    $.ajax({
      url: e,
      cache: !1,
      success: function (e) {
        $(t).find(".news-content").append(e),
          Mobile.matches
            ? $(".news-text img").addClass("zoom-pic")
            : $(".news-text img").removeClass("zoom-pic"),
          ZoomPic(),
          $(".news-text a, .news-text p a").on("click", function (e) {
            e.preventDefault();
            e = $(this).attr("href");
            return window.open(e, "_blank"), !1;
          }),
          $(".click-hover, .news-section").addClass("show"),
          $(t)
            .find(".news-content")
            .stop()
            .animate({ opacity: 1 }, 1e3, "linear", function () {
              $(".news-content").addClass("show"),
                $(t).addClass("show"),
                $(".loadx").fadeOut(400, "linear", function () {
                  $(".loadx").remove();
                }),
                Mobile.matches
                  ? detectBut()
                  : setTimeout(function () {
                      ScrollNiceC();
                    }, 500);
            }),
          $(".close-news, .click-hover").on("click", function () {
            var e = $(".nav li.current a").attr("href"),
              t = $(".nav li.current a").attr("data-title"),
              i = $(".nav li.current a").attr("data-keyword"),
              o = $(".nav li.current a").attr("data-description");
            changeUrl(
              e,
              t,
              o,
              i,
              $(".nav li.current a").attr("data-name"),
              t,
              o
            ),
              $(".colum-box-news, .click-hover, .news-section").removeClass(
                "show"
              ),
              $(".news-content")
                .stop()
                .animate({ opacity: 0 }, 500, "linear", function () {
                  $(".news-list").removeClass("hide").addClass("fadein"),
                    $(".wheel").removeClass("hide"),
                    $(".scrollC").scrollTop(0),
                    $(".scrollC").getNiceScroll().remove(),
                    $(".news-content").children().remove(),
                    $(".news-content").removeClass("show"),
                    ScrollNiceB();
                });
          });
      },
    });
}
function LoadProgress(e, t) {
  $(".scrollB").children().length && $(".scrollB").children().remove(),
    $.ajax({
      url: e,
      cache: !1,
      success: function (e) {
        $(".scrollB").append(e),
          Loadpic(),
          $(".title-main h2").text(t),
          $(".title-main h2").lettering(),
          TweenLite.set($(".title-main h2  > span"), { opacity: 0 }),
          $(".progress-list")
            .stop()
            .animate({ opacity: 1 }, 800, "linear", function () {
              $(".progress-list").addClass("show"),
                $(".box-progress .view-album").length &&
                  (Option(),
                  $(".box-progress").on("click", function (e) {
                    e.preventDefault(),
                      $(this).find(".view-album").trigger("click");
                  })),
                TweenLite.fromTo(
                  $(".title-main h2  > span"),
                  1,
                  { opacity: 0 },
                  {
                    opacity: 1,
                    delay: RanDom(0.15, 0.55),
                    ease: Power0.easeOut,
                  }
                ),
                $(".box-progress").each(function (e) {
                  var t = $(this);
                  setTimeout(function () {
                    $(t).addClass("show");
                  }, 100 * (e + 1));
                }),
                0 == News && ($(".select-list").addClass("fadein"), (News = 1)),
                Mobile.matches ||
                  setTimeout(function () {
                    ScrollNiceB(),
                      "block" ==
                        $(".progress-list .nicescroll-rails").css("display") &&
                        $(".wheel").addClass("show no-click");
                  }, 1e3),
                $(".loadx").fadeOut(400, "linear", function () {
                  $(".loadx").remove();
                });
            });
      },
    });
}
function AniTitle() {
  $(".slogan h3").removeClass("fadeinup"),
    TweenLite.set($(".slogan h2 span"), { opacity: 0 }),
    new TimelineLite({
      delay: 1,
      onComplete: function () {
        $(".slogan h3").addClass("fadeinup"),
          $(".mouse-wheel").addClass("show");
      },
    }).staggerTo(
      $(".slogan h2 span"),
      0.5,
      { opacity: 1, ease: Power0.easeOut },
      0.06,
      0.2
    );
}
function ZoomMap() {
  $(".viewer").addClass("desktop fadein");
  var e = $(".viewer"),
    i =
      (e
        .find(".panzoom")
        .panzoom({
          $zoomIn: $(".pic-zoom-in"),
          $zoomOut: $(".pic-zoom-out"),
          maxScale: 2.4,
          minScale: 1,
          increment: 0.2,
          contain: "automatic",
        })
        .panzoom("zoom"),
      e.find(".panzoom").panzoom());
  i.on("mousewheel.focal", function (e) {
    e.preventDefault();
    var t = e.delta || e.originalEvent.wheelDelta,
      t = t ? t < 0 : 0 < e.originalEvent.deltaY;
    i.panzoom("zoom", t, { increment: 0.1, animate: !1, focal: e });
  }),
    $(".map-img, .pointer-map, .map-svg").addClass("show"),
    ScaleMap(),
    setTimeout(function () {
      $(".apartment-pointer").addClass("show");
    }, 1e3);
}
function ScaleMap() {
  var e;
  $(".panzoom").css({
    "-webkit-transform": "matrix(1, 0, 0, 1, 0, 0)",
    transform: "matrix(1, 0, 0, 1, 0, 0)",
  }),
    (e =
      0.59 <= $(window).height() / $(window).width()
        ? $(window).height() / 1500
        : $(window).height() / 1200),
    $(".map-img.show").scale(e);
}
function FocusText() {
  $("input, textarea")
    .focus(function (e) {
      $(this).parent().find(".holder").addClass("hide");
    })
    .focusout(function (e) {
      "" == $(this).val() &&
        $(this).parent().find(".holder").removeClass("hide");
    });
}
function ScrollNiceA() {
  Mobile.matches
    ? ($(".scrollA").getNiceScroll().remove(),
      $(".scrollA").css({ "overflow-x": "visible", "overflow-y": "visible" }))
    : ($(".show-text .scrollA").css({
        "overflow-x": "hidden",
        "overflow-y": "hidden",
      }),
      $(".show-text .scrollA").getNiceScroll().show(),
      $(".show-text .scrollA").niceScroll({
        touchbehavior: !0,
        horizrailenabled: !1,
        cursordragontouch: !0,
        grabcursorenabled: !1,
        cursorfixedheight: 150,
      }),
      $(".show-text .scrollA").animate({ scrollTop: "0px" }));
}
function ScrollNiceB() {
  Mobile.matches
    ? ($(".scrollB").getNiceScroll().remove(),
      $(".scrollB").css({ "overflow-x": "visible", "overflow-y": "visible" }))
    : ($(".scrollB").css({ "overflow-x": "auto", "overflow-y": "auto" }),
      $(".scrollB").getNiceScroll().show(),
      $(".scrollB").niceScroll({
        touchbehavior: !0,
        horizrailenabled: !1,
        cursordragontouch: !0,
        grabcursorenabled: !1,
      }),
      0 == News && $(".scrollB").animate({ scrollTop: "0px" }));
}
function ScrollNiceC() {
  Mobile.matches
    ? ($(".scrollC").getNiceScroll().remove(),
      $(".scrollC").css({ "overflow-x": "visible", "overflow-y": "visible" }))
    : ($(".scrollC").css({ "overflow-x": "hidden", "overflow-y": "hidden" }),
      $(".scrollC").getNiceScroll().show(),
      $(".scrollC").niceScroll({
        touchbehavior: !0,
        horizrailenabled: !1,
        cursordragontouch: !0,
        grabcursorenabled: !1,
      }),
      $(".scrollC").animate({ scrollTop: "0px" }));
}
function ScrollNiceHide() {
  $(".scrollA, .scrollB, .scrollC").getNiceScroll().remove();
}
function LinkPage() {
  $(
    ".link-home, .link-load, .view-more, .pointer-map, .go-details, .go-page,.view-detail"
  ).on("click", function (e) {
    e.preventDefault(),
      $(".mask").removeClass("finish show").addClass("show-page");
    var t = $(this).attr("href");
    return (
      $(".container, .footer, .slogan, .go-top")
        .stop()
        .animate({ opacity: 1 }, 1e3, "linear", function (e) {
          window.location = t;
        }),
      !1
    );
  }),
    $(".link-blank, .item-brochure").on("click", function (e) {
      e.preventDefault();
      e = $(this).find("a").attr("href");
      return window.open(e, "_blank"), !1;
    });
}
function ContentLoad() {
  var e, t, i, o, s, n;
  ResizeWindows(),
    LinkPage(),
    FocusText(),
    NavClick(),
    Option(),
    ZoomPic(),
    $("html, body").removeClass("no-scroll"),
    $("#home-page").length ||
      ($(".logo").css({ cursor: "pointer" }),
      $(".logo").on("click", function () {
        $(".link-home").trigger("click");
      }),
      $(".header, .footer").addClass("show"),
      setTimeout(function () {
        $(".box-nav").addClass("show");
      }, 800)),
    Mobile.matches && $(".header, .footer, .box-slider").addClass("show"),
    setTimeout(function () {
      $(".title-page").addClass("on-show");
    }, 500),
    setTimeout(function () {
      $(".mask").addClass("finish");
    }, 1e3),
    setTimeout(function () {
      $(
        "#home-page, #location-page, #news-page, #progress-page, #contact-page, #thankyou-page"
      ).length || $(".wheel").addClass("show");
    }, 600),
    Mobile.matches &&
      $(".news-list, .bot-circle").mousewheel(function (e, t) {
        $(this).scrollLeft(this.scrollLeft + 40 * -t), e.preventDefault();
      }),
    $(".hotline").on("click", function () {
      actionFn(), (window.location = $(".hotline").attr("href"));
    }),
    $("#home-page").length &&
      ($(".item-faci-home").length && AniIMG(),
      $(".item-news-home").on("click", function () {
        $(this).find("a").trigger("click");
      }),
      $(".item-album-home").on("click", function () {
        $(this).find("button").trigger("click");
      }),
      $(".mouse-wheel").on("click", function () {
        $('.box-nav li button[data-page="home-intro"]')
          .parent()
          .trigger("click");
      }),
      $(".bottom-link > a").addClass("hidden"),
      Mobile.matches
        ? (AniTitle(),
          $(".map-mobile, .pointer-map,  .map-img").addClass("show"),
          $(".map-mobile.show .map-img").addClass("pinch-zoom"),
          $(".pinch-zoom").each(function (e, t) {
            new PinchZoom.default(t, { draggableUnzoomed: !1 });
          }))
        : ($(".map-img").addClass("show"), ScaleMap()),
      $(".home-popup").length &&
        setTimeout(function () {
          var e = $(".home-popup").attr("data-href");
          return (
            $("html, body").addClass("no-scroll"),
            $(".overlay-dark").addClass("show"),
            popupLoad(e),
            !1
          );
        }, 1e3)),
    $("#about-page").length &&
      (Mobile.matches
        ? $(".group-central.current").length &&
          ((t = $(".group-central.current").offset().top - 60),
          setTimeout(function () {
            $("html, body")
              .stop()
              .animate({ scrollTop: t }, 1500, "easeInOutExpo");
          }, 1e3))
        : $(".box-nav li.current").length &&
          setTimeout(function () {
            $(".box-nav li.current button").trigger("click");
          }, 1e3)),
    $("#location-page").length &&
      ($(".bot-circle").scrollLeft(0),
      Mobile.matches
        ? ($(".map-mobile, .pointer-map,  .map-img").addClass("show"),
          $(".map-mobile.show .map-img").addClass("pinch-zoom"),
          $(".pinch-zoom").each(function (e, t) {
            new PinchZoom.default(t, { draggableUnzoomed: !1 });
          }))
        : ZoomMap(),
      $(".dot-p").hover(
        function (e) {
          var t, i;
          Mobile.matches ||
            ($(".show-box").removeClass("showup"),
            (t = $(this).attr("data-dot")),
            (i = e.clientX),
            (e = e.clientY),
            "dot-19" == t || "dot-20" == t || "dot-21" == t
              ? $(".show-box[data-box='" + t + "']").css({
                  left: i - 280,
                  top: e - 30,
                })
              : $(".show-box[data-box='" + t + "']").css({
                  left: i + 40,
                  top: e - 30,
                }),
            $(".show-box[data-box='" + t + "']").addClass("showup"));
        },
        function () {
          Mobile.matches || $(".show-box").removeClass("showup");
        }
      ),
      $(".svg-number g").on("click", function () {
        $(".show-box, .svg-number g").removeClass("active");
        var e = $(this).attr("data-dot"),
          e =
            ($(".show-box[data-box='" + e + "']").addClass("active"),
            $(this).addClass("active"),
            $(".scroll-list").offset().left),
          t = $(".show-box.active").offset().left,
          i = $(".bot-circle").width() / 2 - $(".show-box").width() / 2;
        $(".bot-circle")
          .stop()
          .animate({ scrollLeft: t - i - e }, "slow");
      })),
    $("#facilities-page").length &&
      ($(".note-facilities").scrollLeft(0),
      $(".bottom-link a:first-child").addClass("hidden"),
      $(".group-central").length < 2 &&
        $(".group-central .title-main, .wheel").addClass("display-none"),
      $(".all-dot-top button").on("mouseenter click", function (e) {
        e.preventDefault(),
          e.stopPropagation(),
          $(".all-dot-top button, .note-facilities li").removeClass("current"),
          $(this).addClass("current"),
          $(".show-box-pic").removeClass("showup");
        var e = $(this).attr("data-name"),
          t = $(this).offset().left,
          i = $(this).offset().top,
          o = $(this).attr("data-box"),
          s = $(".show-box-pic[data-pic='" + o + "']").innerHeight(),
          n = $(".show-box-pic[data-pic='" + o + "']").innerWidth();
        return (
          Mobile.matches
            ? ($(".show-box-pic[data-pic='" + o + "']")
                .css({ left: t - (n / 2 - 10), top: i - (s + 80) })
                .addClass("showup"),
              $(".note-facilities li[data-text='" + e + "']").addClass(
                "current"
              ))
            : ($(".show-box-pic.no-pic[data-pic='" + o + "']")
                .css({ left: t - (n / 2 - 80), top: i - (s + 30) })
                .addClass("showup"),
              $(".show-box-pic:not(.no-pic)[data-pic='" + o + "']")
                .css({ left: t + 60, top: i - s / 2 })
                .addClass("showup"),
              $(".note-facilities li[data-text='" + e + "']").addClass(
                "current"
              ),
              $(".note-facilities li.current").offset().top),
          !1
        );
      }),
      $(".all-dot-top button, .note-facilities li").on(
        "mouseleave",
        function () {
          $(".all-dot-top button, .note-facilities li").removeClass("current"),
            $(".show-box-pic").removeClass("showup");
        }
      ),
      $(".all-dot-top button:not(.no-pic)").on("click", function (e) {
        return (
          e.preventDefault(),
          e.stopPropagation(),
          $(".show-box-pic").removeClass("current"),
          Mobile.matches ||
            ((e = $(this).attr("data-name")),
            $(".show-box-pic[data-pic='" + e + "']")
              .removeClass("showup")
              .addClass("current"),
            "" !== e &&
              (ThumbZoom(
                $(".show-box-pic[data-pic='" + e + "']")
                  .find("img")
                  .attr("data-src"),
                $(".show-box-pic[data-pic='" + e + "']")
                  .find(".faci-text h3")
                  .text()
              ),
              $(".all-dot-top button, .note-facilities li").removeClass(
                "current"
              ))),
          !1
        );
      }),
      $(".note-facilities").on("mouseenter", function () {
        $(".box-slider").addClass("single");
      }),
      $(".note-facilities").on("mouseleave", function () {
        $(".box-slider").removeClass("single");
      }),
      $(".note-facilities li").on("mouseenter", function (e) {
        e.preventDefault(),
          e.stopPropagation(),
          $(".all-dot-top button, .note-facilities li").removeClass("current"),
          $(".show-box-pic").removeClass("showup"),
          $(this).addClass("current");
        e = $(this).attr("data-text");
        $(".all-dot-top button[data-name='" + e + "']").trigger("mouseenter"),
          $(".all-dot-top button[data-name='" + e + "']").addClass("current");
      }),
      $(".note-facilities li").on("click", function (e) {
        e.preventDefault(),
          e.stopPropagation(),
          $(".all-dot-top button, .note-facilities li").removeClass("current"),
          $(".show-box-pic").removeClass("showup"),
          $(this).addClass("current");
        var e = $(this).attr("data-text"),
          t =
            ($(".all-dot-top button[data-name='" + e + "']").addClass(
              "current"
            ),
            $(".show-box-pic[data-pic='" + e + "']")
              .find("img")
              .attr("data-src")),
          e = $(".show-box-pic[data-pic='" + e + "']")
            .find(".faci-text h3")
            .text();
        null != t && ThumbZoom(t, e);
      }),
      $(".show-box-pic:not(.no-pic)").on("click", function (e) {
        return (
          e.preventDefault(),
          e.stopPropagation(),
          $(".all-dot-top button, .note-facilities li").removeClass("current"),
          $(".show-box-pic").removeClass("current"),
          $(this).removeClass("showup").addClass("current"),
          ThumbZoom(
            $(this).find("img").attr("data-src"),
            $(this).find(".faci-text h3").text()
          ),
          $(".show-box-pic").removeClass("showup"),
          !1
        );
      }),
      $(".show-box-pic.no-pic").on("click", function (e) {
        return (
          e.preventDefault(),
          e.stopPropagation(),
          $(".show-box-pic").removeClass("showup"),
          $(".all-dot-top button, .note-facilities li").removeClass("current"),
          !1
        );
      }),
      $(".container").on("click", function (e) {
        return (
          e.preventDefault(),
          $(".all-dot-top button, .note-facilities li").removeClass("current"),
          $(".show-box-pic").removeClass("current"),
          $(".show-box-pic").removeClass("showup"),
          !1
        );
      }),
      Mobile.matches &&
        $(".note-facilities").mousewheel(function (e, t) {
          $(this).scrollLeft(this.scrollLeft + 40 * -t), e.preventDefault();
        }),
      Mobile.matches
        ? $(".group-central.current").length &&
          ((t = $(".group-central.current").offset().top - 60),
          setTimeout(function () {
            $("html, body")
              .stop()
              .animate({ scrollTop: t }, 1500, "easeInOutExpo");
          }, 1e3))
        : $(".box-nav li.current").length &&
          setTimeout(function () {
            $(".box-nav li.current button").trigger("click");
          }, 1e3)),
    $("#apartment-page").length &&
      ($(".bottom-link a:nth-child(2)").addClass("hidden"),
      $(".m-block").on("mouseenter", function () {
        $(".block-title").removeClass("current");
        var e = $(this).attr("data-block");
        $('.block-title[data-block= "' + e + '"]').addClass("current");
      }),
      $(".m-block").on("mouseleave", function () {
        $(".block-title").removeClass("current");
      }),
      $(".m-block").on("click", function () {
        var e,
          t = $(this).attr("data-go");
        Mobile.matches
          ? ((e = $(".group-central[data-name='" + t + "']").offset().top - 60),
            $("html, body")
              .stop()
              .animate({ scrollTop: e }, 1500, "easeInOutExpo"))
          : $('.box-nav li button[data-page="' + t + '"]')
              .parent()
              .trigger("click");
      }),
      $(".onarea").on("mouseover", function (e) {
        var t, i, o, s;
        Mobile.matches ||
          ($(".house-text").removeClass("show"),
          (t = $(this).attr("data-name")),
          (i = $(".num[data-num='" + t + "']").offset().left),
          (o = $(".num[data-num='" + t + "']").offset().top),
          (s = $(".house-text[data-block='" + t + "']").width()),
          $(".house-text[data-block='" + t + "']").innerHeight(),
          $(".house-text[data-block='" + t + "']").css({
            left: i - (s / 2 + 20),
            top: o - 100,
          }),
          $(".house-text[data-block='" + t + "']").addClass("show"),
          $(".num[data-num='" + t + "']").removeClass("scalelarge"));
      }),
      $(".onarea").on("mouseout", function (e) {
        Mobile.matches ||
          ($(".house-text").removeClass("show"),
          $(".show-text .num").addClass("scalelarge"));
      }),
      $(".onarea").on("click", function (e) {
        e.preventDefault();
        var t = $(this).attr("href"),
          e = $(this).attr("data-name"),
          i = $(this)
            .parent()
            .parent()
            .parent()
            .parent()
            .find(".title-main h3")
            .text(),
          o = $(".house-text[data-block='" + e + "'] .num-block").text(),
          s = $(this).attr("data-block"),
          n = $(this).attr("href"),
          a = $(this).attr("data-title"),
          r = $(this).attr("data-keyword"),
          l = $(this).attr("data-description");
        return (
          changeUrl(n, a, l, r, $(this).attr("data-name"), a, l),
          $(".house-text").removeClass("current"),
          $(".house-text[data-block='" + e + "']").addClass("current"),
          $(".house-text.current").parent().addClass("on-slide"),
          $(".loadx").length ||
            $("body").append('<div class="loadx" style="display:block"></div>'),
          $("html, body").addClass("no-scroll"),
          $(".overlay-dark").addClass("solid show"),
          $(".nav-click").addClass("hide"),
          $(".mouse").addClass("show"),
          $(".fix-footer").addClass("go-bottom"),
          $(".right-header").addClass("align-left").removeClass("align-right"),
          $(".load-apartment")
            .stop()
            .fadeIn(300, "linear", function () {
              $(".house-detail").length && $(".house-detail").remove(),
                ApartmentLoad(t, o, i, s);
            }),
          !1
        );
      }),
      $(".house-text").on("click", function (e) {
        e.preventDefault();
        var t = $(this).attr("data-block");
        return (
          $(".house-detail").length
            ? $(".house-detail")
                .stop()
                .fadeOut(500, "linear", function () {
                  $(".house-detail").remove(),
                    $(".onarea[data-name='" + t + "']").trigger("click");
                })
            : $(".load-apartment")
                .stop()
                .fadeIn(300, "linear", function () {
                  $(".onarea[data-name='" + t + "']").trigger("click");
                }),
          !1
        );
      }),
      $(".block-slider").each(function (e, s) {
        var t = $(s).parent().find(".sub-menu");
        $(t).on("click", "button", function (e) {
          e.preventDefault();
          var e = $(this).parent().index(),
            e =
              ($(this).attr("data-name"),
              $(s).data("btq.slidebox").to(e, 600, !0),
              $(this).attr("data-href")),
            t = $(this).attr("data-title"),
            i = $(this).attr("data-keyword"),
            o = $(this).attr("data-description");
          changeUrl(e, t, o, i, $(this).attr("data-name"), t, o);
        }),
          Mobile.matches;
      }),
      Mobile.matches
        ? $(".group-slide.current").length
          ? ((t = $(".group-slide.current").offset().top - 60),
            setTimeout(function () {
              $("html, body")
                .stop()
                .animate({ scrollTop: t }, 1500, "easeInOutExpo");
            }, 1e3))
          : $(".group-central.current").length &&
            ((t = $(".group-central.current").offset().top - 60),
            setTimeout(function () {
              $("html, body")
                .stop()
                .animate({ scrollTop: t }, 1500, "easeInOutExpo");
            }, 1e3))
        : $(".box-nav li.current").length &&
          setTimeout(function () {
            $(".box-nav li.current button").trigger("click"),
              $(".sub-menu li.subcurrent").length &&
                setTimeout(function () {
                  $(".sub-menu li.subcurrent button").trigger("click");
                }, 1e3);
          }, 1e3),
      $(".onarea.current").length &&
        setTimeout(function () {
          $(".onarea.current").trigger("click");
        }, 2e3)),
    $("#library-page").length &&
      ($(".view-video, .player").length &&
        (((i = document.createElement("script")).src =
          "https://www.youtube.com/player_api"),
        (e =
          document.getElementsByTagName("script")[0]).parentNode.insertBefore(
          i,
          e
        )),
      $(".pic-library").on("click", function (e) {
        return (
          e.preventDefault(), $(this).find(".view-album").trigger("click"), !1
        );
      }),
      $(".box-pdf").on("click", function (e) {
        return e.preventDefault(), $(this).find("a").trigger("click"), !1;
      }),
      Mobile.matches
        ? $(".group-central.current").length &&
          ((t = $(".group-central.current").offset().top - 60),
          setTimeout(function () {
            $("html, body")
              .stop()
              .animate({ scrollTop: t }, 1500, "easeInOutExpo");
          }, 1e3))
        : $(".box-nav li.current").length &&
          setTimeout(function () {
            $(".box-nav li.current button").trigger("click");
          }, 1e3)),
    $("#news-page").length &&
      ($(".link-page").each(function (e) {
        var t = $(this);
        setTimeout(function () {
          $(t).addClass("show");
        }, 100 * (e + 1));
      }),
  Mobile.matches && !$(".link-page.current").length &&
    $(".link-page:first").addClass("current"),
        // $(".link-page").on("click", function (e) {
        //   e.preventDefault(),
        //     (News = 1),
        //     $(".loadx").length ||
        //       $("body").append('<div class="loadx" style="display:block"></div>'),
        //     $(".link-page").removeClass("current"),
        //     $(this).addClass("current");
        //   var t = $(".colum-box-news"),
        //     e =
        //       ($(this).find(".head-text a").attr("data-name"),
        //       $(this).find("a").attr("href")),
        //     i = $(this).find("a").attr("data-title"),
        //     o = $(this).find("a").attr("data-keyword"),
        //     s = $(this).find("a").attr("data-description"),
        //     n =
        //       (changeUrl(e, i, s, o, $(this).find("a").attr("data-name"), i, s),
        //       $(this).find(".head-text a").attr("href"));
        //   return (
        //     $(".news-content").removeClass("show"),
        //     $(".footer").removeClass("align"),
        //     $(".news-list, .wheel").addClass("hide"),
        //     $(".scrollB").getNiceScroll().hide(),
        //     $(".news-content")
        //       .stop()
        //       .animate({ opacity: 0 }, 600, "linear", function () {
        //         NewsLoad(n, t);
        //       }),
        //     !1
        //   );
        // }),
      Mobile.matches
        ? $(".colum-box-news").hasClass("show") ||
          $(".news-list").each(function (e, t) {
            ($(".link-page.current").length
              ? $(t).find(".link-page.current")
              : $(t).find(".group:first-child .link-page:first-child")
            ).trigger("click");
          })
        : (ScrollNiceB(),
          setTimeout(function () {
            ScrollNiceB();
          }, 1e3),
          setTimeout(function () {
            "block" == $(".news-list .nicescroll-rails").css("display") &&
              $(".wheel").addClass("show no-click");
          }, 1200)),
      $(".link-page.current").length &&
        $(".link-page.current").trigger("click")),
    $("#progress-page").length &&
      ($(".select-header").bind("click", function () {
        $(".select-header").hasClass("onclick")
          ? ($(".select-header").removeClass("onclick"),
            $(this).next(".select-box").fadeOut(200, "linear"))
          : ($(this).addClass("onclick"),
            $(this).next(".select-box").fadeIn(200, "linear"),
            $(this)
              .closest(".select-list")
              .on("mouseleave", function () {
                $(this).find(".select-box").fadeOut(200, "linear"),
                  $(".select-header").removeClass("onclick");
              }));
      }),
      $(".select-box li a").on("click", function (e) {
        e.preventDefault(),
          $(".progress-list").removeClass("show"),
          $(this).parent().parent().find("li").removeClass("selected"),
          $(this)
            .parent()
            .parent()
            .parent()
            .parent()
            .find(".select-header h3")
            .text($(this).text()),
          $(this).parent().addClass("selected"),
          $(this).closest(".select-box").fadeOut(200, "linear"),
          $(".select-header").removeClass("onclick");
        $(this).attr("data-month");
        var t = $(this).attr("href"),
          i = $(this).find("h3").text(),
          e = (ScrollNiceHide(), $(this).attr("href")),
          o = $(this).attr("data-title"),
          s = $(this).attr("data-keyword"),
          n = $(this).attr("data-description");
        return (
          changeUrl(e, o, n, s, $(this).attr("data-month"), o, n),
          $(".progress-list")
            .stop()
            .animate({ opacity: 0 }, 500, "linear", function () {
              $(".wheel").removeClass("show"), LoadProgress(t, i);
            }),
          !1
        );
      }),
      $(".select-box li.selected").length
        ? $(".select-box li.selected a").trigger("click")
        : ((i = new Date()),
          (o = i.getMonth() + 1) < 10 && (o = "0" + o),
          (s = i.getFullYear()),
          (n = 0),
          $(".select-box li a").each(function (e, t) {
            $(t).attr("data-month") == o + "-" + s && (n = 1);
          }),
          (1 == n
            ? $(".select-box li a[data-month='" + o + "-" + s + "']")
            : $(".select-box li:first-child a")
          ).trigger("click"))),
    $("#contact-page").length;
}
function ThumbZoom(e, t) {
  $("html, body").addClass("no-scroll"),
    $(this).parent().addClass("to-scroll"),
    $(".loadx").length ||
      $("body").append('<div class="loadx" style="display:block"></div>'),
    $(".all-pics").addClass("show"),
    $(".all-pics").append('<div class="full"  style="display:block"></div>'),
    $(".overlay-dark").addClass("show");
  $(".all-pics")
    .find(".full")
    .append('<img src ="' + e + '" alt="pic" >'),
    $(".all-pics").find(".full").append("<span></span>"),
    $("body").append('<button class="close-pics" aria-label="close"></button>'),
    $(".all-pics").append(
      '<button class="close-pics-small" aria-label="close"></button>'
    ),
    $(".all-pics").prepend('<div class="text-length"><h3></h3></div>'),
    $(".all-pics img").on("load", function () {
      $(".all-pics").addClass("show"),
        $(".text-length h3").text(t),
        Mobile.matches
          ? ($(".full").addClass("pinch-zoom"),
            $(".pinch-zoom").each(function (e, t) {
              new PinchZoom.default(t, {});
            }))
          : ($(".full").addClass("dragscroll"), $(".dragscroll").draptouch()),
        1 < $(".full img").length && $(".full img").last().remove(),
        $(".loadx").fadeOut(500, function () {
          Mobile.matches || detectMargin(),
            $(".full img, .text-length").addClass("fadein"),
            $(".loadx").remove();
        });
    }),
    Mobile.matches ||
      $(".full span").on("click", function () {
        $(".close-pics").trigger("click");
      }),
    $(".close-pics, .close-pics-small").on("click", function () {
      $(".loadx").remove(),
        $(".full").fadeOut(300, "linear", function () {
          var e;
          $(".overlay-dark").removeClass("show"),
            $(
              ".all-pics .full, .all-pics .text-length, .all-pics .pinch-zoom-container"
            ).remove(),
            $(".close-pics, .close-pics-small").remove(),
            $(".all-pics").removeClass("show"),
            $("html, body").removeClass("no-scroll"),
            $(".to-scroll").length &&
              ((e = $(".to-scroll").offset().top),
              Mobile.matches && $("html, body").scrollTop(e - 60),
              $(".to-scroll").removeClass("to-scroll"));
        });
    });
}
function ZoomPic() {
  $("img").on("click", function () {
    var e;
    return (
      $(this).hasClass("zoom-pic") &&
        Mobile.matches &&
        ($("html, body").addClass("no-scroll"),
        $(this).parent().addClass("to-scrollZ"),
        $(".loadx").length ||
          $("body").append('<div class="loadx" style="display:block"></div>'),
        $(".all-pics").addClass("show"),
        $(".all-pics").append(
          '<div class="full"  style="display:block"></div>'
        ),
        $(".details-content").length
          ? $(".overlay-dark").addClass("level-index-in")
          : $(".overlay-dark").addClass("show"),
        (e = $(this).attr("src")),
        $(".all-pics")
          .find(".full")
          .append('<img src ="' + e + '" alt="pic" />'),
        $(".all-pics").find(".full").append("<span></span>"),
        $("body").append(
          '<button class="close-pics" aria-label="close"></button>'
        ),
        $(".all-pics").append(
          '<button class="close-pics-small" aria-label="close"></button>'
        ),
        $(".all-pics img").on("load", function () {
          $(".all-pics").addClass("show"),
            Mobile.matches
              ? ($(".full").addClass("pinch-zoom"),
                $(".pinch-zoom").each(function (e, t) {
                  new PinchZoom.default(t, { draggableUnzoomed: !1 });
                }))
              : ($(".full").addClass("dragscroll"),
                $(".dragscroll").draptouch()),
            1 < $(".full img").length && $(".full img").last().remove(),
            $(".loadx").fadeOut(400, "linear", function () {
              Mobile.matches || detectMargin(),
                $(".full img").addClass("fadein"),
                $(".loadx").remove();
            });
        }),
        Mobile.matches ||
          $(".full span").on("click", function () {
            $(".close-pics").trigger("click");
          }),
        $(".close-pics-small, .close-pics").on("click", function () {
          $(".loadx").remove(),
            $(".full").fadeOut(300, "linear", function () {
              var e;
              $(".all-pics .full,  .all-pics .pinch-zoom-container").remove(),
                $(".close-pics-small, .close-pics").remove(),
                $(".all-pics").removeClass("show"),
                $(".details-content").length
                  ? $(".overlay-dark").removeClass("level-index-in")
                  : ($("html, body").removeClass("no-scroll"),
                    $(".overlay-dark").removeClass("show"),
                    $(".to-scrollZ").length &&
                      ((e = $(".to-scrollZ").offset().top),
                      $(".to-scrollZ").removeClass("to-scrollZ"),
                      Mobile.matches && $("html, body").scrollTop(e - 60)));
            });
        })),
      !1
    );
  });
}
function Option() {
  $(".download-pdf").on("click", function (e) {
    e.preventDefault();
    e = $(this).attr("href");
    return window.open(e, "_blank"), !1;
  }),
    $(".pic-box").on("click", function (e) {
      return e.preventDefault(), $(this).find("a").trigger("click"), !1;
    }),
    $(".view-album:not(.link-load), .show-album").on("click", function (e) {
      e.preventDefault();
      var t = $(this).attr("data-href") || $(this).attr("href");
      return (
        $(".loadx").length ||
          $("body").append('<div class="loadx" style="display:block"></div>'),
        $("html, body").addClass("no-scroll"),
        $(".overlay-dark").addClass("show"),
        $(".all-album").fadeIn(300, "linear", function () {
          AlbumLoad(t, 0);
        }),
        !1
      );
    }),
    $(".zoom.album").on("click", function (e) {
      e.preventDefault(), $(this).parent().addClass("viewalbum");
      var t = $(this).attr("data-href") || $(this).attr("href"),
        i = $(this).parent().parent().parent().index();
      return (
        $(".loadx").length ||
          $("body").append('<div class="loadx" style="display:block"></div>'),
        $("html, body").addClass("no-scroll"),
        $(".overlay-dark").addClass("show"),
        $(".all-album").fadeIn(300, "linear", function () {
          AlbumLoad(t, i);
        }),
        !1
      );
    }),
    $(".view-video, .player").on("click", function (e) {
      e.preventDefault(), $(this).parent().addClass("to-scrollV");
      var t,
        i = $(this).attr("data-href") || $(this).attr("href"),
        e = $(this).attr("data-embed"),
        o = e.match(
          /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/
        ),
        o = o && 11 == o[2].length ? o[2] : "no video found";
      return (
        "" !== e &&
          (t =
            '<iframe id="VYT" src="https://www.youtube.com/embed/' +
            o +
            "?autoplay=1&enablejsapi=1&controls=1&loop=0&playsinline=1&color=white&rel=0&cc_load_policy=1&playlist=" +
            o +
            '" frameborder="0"  allow="autoplay" allowfullscreen></iframe>'),
        console.log(t),
        $(".loadx").length ||
          $("body").append('<div class="loadx" style="display:block"></div>'),
        $("html, body").addClass("no-scroll"),
        $(".overlay-dark").addClass("show"),
        $(".allvideo").fadeIn(300, "linear", function () {
          VideoLoad(i, t);
        }),
        !1
      );
    }),
    $(".zoom:not(.album),  .zoom-mobile").on("click", function () {
      $("html, body").addClass("no-scroll"),
        $(".loadx").length ||
          $("body").append('<div class="loadx" style="display:block"></div>'),
        $(".all-pics").addClass("show"),
        $(".all-pics").append(
          '<div class="full"  style="display:block"></div>'
        ),
        $(".overlay-dark").addClass("show");
      var e =
        $(this).parent().find("img").attr("src") ||
        $(this).parent().find("img").attr("data-src") ||
        $(this).attr("data-src");
      return (
        (e = $(this).attr("data-src") ? $(this).attr("data-src") : e),
        $(".all-pics")
          .find(".full")
          .append('<img src ="' + e + '" alt="pic" />'),
        $(".all-pics").find(".full").append("<span></span>"),
        $("body").append(
          '<button class="close-pics" aria-label="close"><svg viewBox="0 0 100 100"><path fill="currentColor" d="M50,54 27.2,76.8 23.2,72.8 46,50 23.2,27.2 27.2,23.2 50,46 72.8,23.2 76.8,27.2 54,50 76.8,72.8 72.8,76.8z"></path></button>'
        ),
        $(".all-pics").append(
          '<button class="close-pics-small"  aria-label="close"></button>'
        ),
        $(".all-pics img").on("load", function () {
          $(".all-pics").addClass("show"),
            Mobile.matches
              ? ($(".full img").addClass("pinch-zoom"),
                $(".pinch-zoom").each(function (e, t) {
                  new PinchZoom.default(t, { draggableUnzoomed: !1 });
                }))
              : ($(".full").addClass("dragscroll"),
                $(".dragscroll").draptouch()),
            1 < $(".full img").length && $(".full img").last().remove(),
            $(".loadx").fadeOut(400, "linear", function () {
              Mobile.matches || detectMargin(),
                $(".full img").addClass("fadein"),
                $(".loadx").remove();
            });
        }),
        Mobile.matches ||
          $(".full span").on("click", function () {
            $(".close-pics").trigger("click");
          }),
        $(".close-pics, .close-pics-small").on("click", function () {
          $(".loadx").remove(),
            $(".full").fadeOut(300, "linear", function () {
              $(".overlay-dark").removeClass("show"),
                $(
                  ".all-pics .full, .all-pics .text-length, .all-pics .pinch-zoom-container"
                ).remove(),
                $(".close-pics, .close-pics-small").remove(),
                $(".all-pics").removeClass("show"),
                $("html, body").removeClass("no-scroll");
            });
        }),
        !1
      );
    });
}
function turnWheelTouch() {
  doTouch = doWheel = !0;
}

function detectBut() {
  $("#news-page").length &&
    $(".link-page").hasClass("current") &&
    Mobile.matches &&
    $(".news-list").each(function (e, t) {
      var i = $(t),
        o = $(t).find(".grid").offset().left,
        t = $(t).find(".link-page.current").offset().left,
        s = $(".news-list").width() / 2 - $(".link-page").width() / 2;
      $(i)
        .stop()
        .animate({ scrollLeft: t - s - o }, "slow");
    });
}

function detectBut2() {
  $("#news-page").length &&
    $(".link-page").hasClass("current") &&
    Mobile.matches &&
    $(".news-list .scrollB").each(function (e, t) {
      var i = $(t),
        o = $(t).find(".grid").offset().left,
        t = $(t).find(".link-page.current").offset().left,
        s = $(".news-list").width() / 2 - $(".link-page").width() / 2;
      $(i)
        .stop()
        .animate({ scrollLeft: t - s - o }, "slow");
    });
}


// function detectBut() {
//   if ($("#news-page").length && $(".link-page").hasClass("current") && Mobile.matches) {
//     $(".news-list").each(function (e, t) {
//       const $newsList = $(t);
//       const $scrollB = $newsList.find(".scrollB");
//       const $current = $scrollB.find(".link-page.current");

//       if ($scrollB.length && $current.length) {
//         const offsetScrollB = $scrollB.offset().left;
//         const offsetCurrent = $current.offset().left;
//         const scrollCenter = $scrollB.width() / 2 - $current.width() / 2;

//         // Chỉ scroll div .scrollB
//         $scrollB.stop().animate(
//           { scrollLeft: offsetCurrent - scrollCenter - offsetScrollB },
//           "slow"
//         );
//       }
//     });
//   }
// }


function detectMargin() {
  var e = $(".full img").width(),
    t = $(".full  img").height(),
    i = $(window).height(),
    o = $(window).width();
  e < o
    ? $(".full img").css({ "margin-left": o / 2 - e / 2 })
    : $(".full img").css({ "margin-left": 0 }),
    t < i
      ? $(".full img").css({ "margin-top": i / 2 - t / 2 })
      : $(".full img").css({ "margin-top": 0 });
}
function LocationHash() {
  var e = window.location.hash.slice(1),
    t = e.split("/")[0],
    i = e.split("/")[1];
  $(".link-page a[data-name='" + e + "']").trigger("click"),
    $(".select-box li a[data-month='" + e + "']").trigger("click"),
    (i
      ? $(".box-nav li button[data-page='" + t + "']")
      : $(".box-nav li button[data-page='" + e + "']")
    ).trigger("click");
}
function hideerror() {
  $(".formError").remove();
}
function hidemsg() {
  $(".contact-success").remove(), $(".register-success").remove();
}
function checkEmail(e) {
  e = document.getElementById(e);
  return !!/^([a-zA-Z0-9_\.\-])+\@(([a-zA-Z0-9\-])+\.)+([a-zA-Z0-9]{2,4})+$/.test(
    e.value
  );
}
function checkNull(e, t, i, o, s) {
  var n = $("#" + e)
    .val()
    .trim();
  return (
    ("" != n && n != i) ||
    (0 < $("#error_" + e).length
      ? $("#error_" + e).html(t)
      : $("#" + e).after(
          '<div class="nameformError parentFormfrm_contact formError"><div id="error_' +
            e +
            '" class="formErrorContent">' +
            t +
            "</div></div>"
        ),
    !1)
  );
}
function checkPhone(e, t, i, o, s) {
  var n = $("#" + e)
    .val()
    .trim();
  return (
    !("" == n || n == i || n.length < 10 || 11 < n.length) ||
    (0 < $("#error_" + e).length
      ? $("#error_" + e).html(t)
      : $("#" + e).after(
          '<div class="nameformError parentFormfrm_contact formError"><div id="error_' +
            e +
            '" class="formErrorContent">' +
            t +
            "</div></div>"
        ),
    !1)
  );
}
function checkMail(e, t, i, o, s) {
  return (
    !!checkEmail(e) ||
    (0 < $("#error_" + e).length
      ? $("#error_" + e).html(t)
      : $("#" + e).after(
          '<div class="nameformError parentFormfrm_contact formError" ><div id="error_' +
            e +
            '" class="formErrorContent">' +
            t +
            "</div></div>"
        ),
    !1)
  );
}
function checkCaptcha(e, t, i, o, s) {
  return (
    $("#" + e)
      .val()
      .trim() ==
      $("#" + e + "_bk")
        .val()
        .trim() ||
    (0 < $("#error_" + e).length
      ? $("#error_" + e).html(t)
      : $("#" + e).after(
          '<div class="nameformError parentFormfrm_contact formError" ><div id="error_' +
            e +
            '" class="formErrorContent">' +
            t +
            "</div></div>"
        ),
    !1)
  );
}
function checkNullTwo(e, t, i, o, s, n, a) {
  var r = $("#" + e)
      .val()
      .trim(),
    t = $("#" + t)
      .val()
      .trim();
  return (
    ("" != r && r != o && "" != t && t != s) ||
    (0 < $("#error_" + e).length
      ? $("#error_" + e).html(i)
      : $("#" + e).after(
          '<div class="nameformError parentFormfrm_contact formError" ><div id="error_' +
            e +
            '" class="formErrorContent">' +
            i +
            "</div></div>"
        ),
    !1)
  );
}
function checkSelect(e, t, i, o, s) {
  var n = $("#" + e).val();
  return (
    ("" != n && n != i && 0 != n) ||
    (0 < $("#error_" + e).length
      ? $("#error_" + e).html(t)
      : $("#" + e).after(
          '<div class="nameformError parentFormfrm_contact formError"><div id="error_' +
            e +
            '" class="formErrorContent">' +
            t +
            "</div></div>"
        ),
    !1)
  );
}
function checkComment(e, t, i, o, s) {
  var n = $("#" + e)
    .val()
    .trim();
  return (
    !$("#other-check:checked").length ||
    ("" != n && n != i) ||
    (0 < $("#error_" + e).length
      ? $("#error_" + e).html(t)
      : $("#" + e).after(
          '<div class="nameformError parentFormfrm_contact formError"><div id="error_' +
            e +
            '" class="formErrorContent">' +
            t +
            "</div></div>"
        ),
    !1)
  );
}
function checkNhucau(e, t, i, o, s) {
  return (
    !(!$("#other-check:checked").length && !$("." + e + ":checked").length) ||
    (0 < $("#error_" + e).length
      ? $("#error_" + e).html(t)
      : $("." + e + ":first").after(
          '<div class="nameformError parentFormfrm_contact formError"><div id="error_' +
            e +
            '" class="formErrorContent">' +
            t +
            "</div></div>"
        ),
    !1)
  );
}
function checkCheckbox(e, t, i, o, s) {
  return (
    !!$("." + e + ":checked").length ||
    (0 < $("#error_" + e).length
      ? $("#error_" + e).html(t)
      : $("." + e + ":first").after(
          '<div class="nameformError parentFormfrm_contact formError"><div id="error_' +
            e +
            '" class="formErrorContent">' +
            t +
            "</div></div>"
        ),
    !1)
  );
}
function checkQuocTich(e, t, i, o, s) {
  return (
    !!$("." + e + ":checked").length ||
    (0 < $("#error_" + e).length
      ? $("#error_" + e).html(t)
      : $("." + e + ":first")
          .parent()
          .after(
            '<div class="nameformError parentFormfrm_contact formError"><div id="error_' +
              e +
              '" class="formErrorContent">' +
              t +
              "</div></div>"
          ),
    !1)
  );
}
function checkCMND(e, t, i, o, s) {
  var n = $("#" + e)
    .val()
    .trim();
  return (
    ("" != n && n != i && (9 == n.length || 12 == n.length)) ||
    (0 < $("#error_" + e).length
      ? $("#error_" + e).html(t)
      : $("#" + e).after(
          '<div class="nameformError parentFormfrm_contact formError"><div id="error_' +
            e +
            '" class="formErrorContent">' +
            t +
            "</div></div>"
        ),
    !1)
  );
}
function checkPassport(e, t, i, o, s) {
  var n = $("#" + e)
    .val()
    .trim();
  return (
    !("" == n || n == i || 12 < n.length) ||
    (0 < $("#error_" + e).length
      ? $("#error_" + e).html(t)
      : $("#" + e).after(
          '<div class="nameformError parentFormfrm_contact formError"><div id="error_' +
            e +
            '" class="formErrorContent">' +
            t +
            "</div></div>"
        ),
    !1)
  );
}
function parseDate(e) {
  e = e.split("/");
  return new Date(e[2], e[1], e[0]);
}
function checkDate(e, t, i, o, s, n) {
  var a = $("#" + e)
      .val()
      .trim(),
    r = a.split("/"),
    r = r[0] + "/" + r[1] + "/" + (parseInt(r[2]) + 2),
    l = new Date(),
    r = parseDate(r).getTime(),
    l = parseDate(
      l.getDate() + "/" + l.getMonth() + "/" + l.getFullYear()
    ).getTime();
  return "" == a || a == i
    ? (0 < $("#error_" + e).length
        ? $("#error_" + e).html(t)
        : $("#" + e).after(
            '<div class="nameformError parentFormfrm_contact formError"><div id="error_' +
              e +
              '" class="formErrorContent">' +
              t +
              "</div></div>"
          ),
      !1)
    : !(l < r) ||
        (0 < $("#error_" + e).length
          ? $("#error_" + e).html(n)
          : $("#" + e).after(
              '<div class="nameformError parentFormfrm_contact formError"><div id="error_' +
                e +
                '" class="formErrorContent">' +
                n +
                "</div></div>"
            ),
        !1);
}
$(document).ready(function () {
  $("#contact").length && document.getElementById("contact").reset(),
    $("#register").length && document.getElementById("register").reset(),
    document.addEventListener(
      "scroll",
      function () {
        var e = $(document).scrollTop();
        $(window).scrollTop();
        100 <= e
          ? $(".header").addClass("hide")
          : $(".header").removeClass("hide"),
          e > $(window).height() / 2
            ? $(".go-top").addClass("show")
            : $(".go-top").removeClass("show"),
          ($(".video-full").length || $(".youtube-video iframe").length) &&
            $(".video-full, .youtube-video iframe").each(function (e, t) {
              Mobile.matches && (isInViewport(t) ? StartPlay : StopPlay)();
            }),
          (windscroll = e);
      },
      { passive: !0 }
    ),
    document.addEventListener("keydown", function (e) {
      e = e.keyCode || e.which;
      38 === e && $(".box-nav li.current").prev().trigger("click"),
        40 === e && $(".box-nav li.current").next().trigger("click"),
        27 === e && $(".full img").length && $(".close-pics").trigger("click");
    }),
    $(".go-top").on("click", function () {
      !Mobile.matches && $(".box-nav, .sub-product").length
        ? $(".box-nav li:first-child,  .sub-product li:first-child").trigger(
            "click"
          )
        : $("html, body").animate({ scrollTop: 0 }, "slow");
    }),
    setTimeout(function () {
      0 == Loadx && ((Loadx = 1), Done());
    }, 1e3);
}),
  (window.onorientationchange = ResizeWindows),
  $(window).on("orientationchange", function () {
    Mobile.matches && $(".colum-box-news").hasClass("show") && detectBut();
  }),
  $(window).resize(function () {
    Mobile.matches ||
      ($(".news-text img").hasClass("zoom-pic") &&
        $(".close-pics-small").trigger("click")),
      ResizeWindows();
  }),
  $(window).on(
    "resize",
    function () {
      ResizeWindows(),
        detectMargin(),
        Mobile.matches
          ? ($(".header").hasClass("show") ||
              $(".header, .footer").addClass("show"),
            $(".box-slider").hasClass("show") ||
              $(".box-slider").addClass("show"),
            $("#home-page").length && AniTitle(),
            $("#home-page, #location-page").length &&
              !$(".map-mobile").hasClass("show") &&
              ($(".map-mobile, .pointer-map, .map-svg, .map-img").addClass(
                "show"
              ),
              $(".map-mobile.show .map-img").addClass("pinch-zoom"),
              $(".pinch-zoom").each(function (e, t) {
                new PinchZoom.default(t, { draggableUnzoomed: !1 });
              })),
            $("#news-page").length &&
              !$(".colum-box-news").hasClass("show") &&
              $(".news-list").each(function (e, t) {
                ($(".link-page.current").length
                  ? $(t).find(".link-page.current")
                  : $(t).find(".group:first-child .link-page:first-child")
                ).trigger("click");
              }),
            $(".block-slider").length &&
              $(".block-slider").hasClass("slide-slidebox") &&
              $(".block-slider").each(function (e, t) {
                $(t).data("btq.slidebox").destroy();
              }))
          : ($(".group-central").hasClass("show-text") ||
              ($(".go-top").removeClass("show"), BoxSlide()),
            $("#home-page").length
              ? $(".home-banner").hasClass("show-text") &&
                $(".header, .footer").removeClass("show")
              : ($(".header, .footer").addClass("show"),
                setTimeout(function () {
                  $(".box-nav").addClass("show");
                }, 800)),
            $("#home-page").length &&
              ($(".map-img").hasClass("show") ||
                $(".map-img, .pointer-map").addClass("show"),
              ScaleMap()),
            $("#location-page").length &&
              (ScaleMap(),
              $(".map-mobile .map-svg, .pointer-map").removeClass("show"),
              $(".viewer").hasClass("desktop") || ZoomMap()),
            $(".dragscroll").length &&
              (detectMargin(), $(".dragscroll").draptouch()),
            $("#home-page").length &&
              ($(".map-img").hasClass("show") || $(".map-img").addClass("show"),
              $(".pointer-map").removeClass("show"),
              ScaleMap()),
            $("#about-page, #library-page, #apartment-page, #facilities-page")
              .length &&
              ($(".box-nav li").hasClass("current")
                ? setTimeout(function () {
                    $(".box-nav li.current").trigger("click"),
                      $(".group-central.show-text .sub-menu li").hasClass(
                        "current"
                      ) &&
                        setTimeout(function () {
                          $(
                            ".group-central.show-text .sub-menu li.current button"
                          ).trigger("click");
                        }, 750);
                  }, 750)
                : $(".box-nav li:first-child ").trigger("click")),
            $("div").hasClass("dragscroll") &&
              ($("div").removeClass(
                "dragscroll draptouch-active draptouch-moving-left draptouch-moving-down"
              ),
              $("div").css({ overflow: "visible" })),
            $(".block-slider").length &&
              !$(".block-slider").hasClass("slide-slidebox") &&
              SlidePicture(),
            $(".news-list").hasClass("hide")
              ? setTimeout(function () {
                  ScrollNiceC();
                }, 250)
              : $(".scrollA, .scrollB").length &&
                setTimeout(function () {
                  ScrollNiceA(), ScrollNiceB();
                }, 250),
            setTimeout(function () {
              $(".home-banner").hasClass("show-text") &&
                $(".header, .footer").removeClass("show");
            }, 300)),
        $(".item-faci-home").length && AniIMG();
    },
    250
  ),
  $(window).bind("popstate", function (e) {
    Mobile.matches || (e.preventDefault(), LinkPage());
    var i,
      t,
      o,
      s = $(".httpserver").text();
    Mobile.matches
      ? ((i =
          null !== e.originalEvent.state
            ? e.originalEvent.state.path
            : document.URL)
          .replace(s, "")
          .split("/"),
        $("#progress-page").length &&
          ($(".nav li a").each(function (e, t) {
            $(t).attr("href") == i && window.history.back();
          }),
          $(".select-box li a").each(function (e, t) {
            $(t).attr("href") == i && (window.location = i);
          })),
        $("#news-page").length &&
          ($(".nav li a").each(function (e, t) {
            $(t).attr("href") == i && window.history.back();
          }),
          $(".link-page a").each(function (e, t) {
            $(t).attr("href") == i && (window.location = i);
          })),
        $("#apartment-page").length &&
          ($(".close-album").length && $(".close-album").trigger("click"),
          $(".nav li a").each(function (e, t) {
            $(t).attr("href") == i &&
              ($(".content-house").length
                ? $(".go-back").trigger("click")
                : window.history.back());
          }),
          $(".box-nav li button").each(function (e, t) {
            $(t).attr("href") == i &&
              ($(".content-house").length ? $(".go-back") : $(t)).trigger(
                "click"
              );
          }),
          $(".sub-menu li button").each(function (e, t) {
            $(t).attr("data-href") == i &&
              ($(".content-house").length ? $(".go-back") : $(t)).trigger(
                "click"
              );
          }),
          $(".onarea").each(function (e, t) {
            $(t).attr("href") == i && $(t).trigger("click");
          })))
      : null !== e.originalEvent.state
      ? ((i = e.originalEvent.state.path),
        (t = e.originalEvent.state.dataName),
        (e = e.originalEvent.state.title),
        (o = document.URL),
        changeUrl(i, e, "", "", t, "", ""),
        i.replace(s, "").split("/"),
        $(
          "#about-page, #location-page, #facilities-page, #library-page, #progress-page, #contact-page"
        ).length &&
          ($(".close-video").length && $(".close-video").trigger("click"),
          $(".close-album").length && $(".close-album").trigger("click"),
          $(".close-pics").length && $(".close-pics").trigger("click"),
          $(".close-map").length && $(".close-map").trigger("click"),
          $(".nav li a").each(function (e, t) {
            $(t).attr("href") == i && window.history.back();
          }),
          $(".sub-news li a").each(function (e, t) {
            $(t).attr("href") == i && window.history.back();
          }),
          $(".box-nav li button").each(function (e, t) {
            $(t).attr("data-href") == i && $(t).trigger("click");
          }),
          $(".sub-nav li a").each(function (e, t) {
            $(t).attr("href") == i && $(t).trigger("click");
          }),
          $(".select-box li a").each(function (e, t) {
            $(t).attr("href") == i && $(t).trigger("click");
          })),
        $("#news-page").length &&
          ($(".news-text").length
            ? $(".close-news").trigger("click")
            : ($(".nav li a").each(function (e, t) {
                $(t).attr("href") == i && window.history.back();
              }),
              $(".link-page a").each(function (e, t) {
                $(t).attr("href") == i && $(t).trigger("click");
              }))),
        $("#apartment-page").length &&
          ($(".close-album").length && $(".close-album").trigger("click"),
          $(".nav li a").each(function (e, t) {
            $(t).attr("href") == i &&
              ($(".content-house").length
                ? $(".go-back").trigger("click")
                : window.history.back());
          }),
          $(".box-nav li button").each(function (e, t) {
            $(t).attr("data-href") == i &&
              ($(".content-house").length ? $(".go-back") : $(t)).trigger(
                "click"
              );
          }),
          $(".sub-menu li button").each(function (e, t) {
            $(t).attr("data-href") == i &&
              ($(".content-house").length ? $(".go-back") : $(t)).trigger(
                "click"
              );
          }),
          $(".onarea").each(function (e, t) {
            $(t).attr("href") == i && $(t).trigger("click");
          })))
      : ((o = document.URL).replace(s, "").split("/"),
        $(
          "#about-page, #location-page, #facilities-page, #library-page, #progress-page, #contact-page"
        ).length &&
          ($(".close-video").length && $(".close-video").trigger("click"),
          $(".close-album").length && $(".close-album").trigger("click"),
          $(".close-pics").length && $(".close-pics").trigger("click"),
          $(".close-map").length && $(".close-map").trigger("click"),
          $(".nav li a").each(function (e, t) {
            $(t).attr("href") == o && window.history.back();
          }),
          $(".sub-news li a").each(function (e, t) {
            $(t).attr("href") == o && window.history.back();
          }),
          $(".box-nav li button").each(function (e, t) {
            $(t).attr("data-href") == o && $(t).trigger("click");
          }),
          $(".sub-nav li a").each(function (e, t) {
            $(t).attr("href") == o && $(t).trigger("click");
          }),
          $(".select-box li a").each(function (e, t) {
            $(t).attr("href") == o && $(t).trigger("click");
          })),
        $("#news-page").length &&
          ($(".news-text").length
            ? $(".close-news").trigger("click")
            : ($(".nav li a").each(function (e, t) {
                $(t).attr("href") == o && window.history.back();
              }),
              $(".link-page a").each(function (e, t) {
                $(t).attr("href") == o && $(t).trigger("click");
              }))),
        $("#apartment-page").length &&
          ($(".close-album").length && $(".close-album").trigger("click"),
          $(".nav li a").each(function (e, t) {
            $(t).attr("href") == o &&
              ($(".content-house").length
                ? $(".go-back").trigger("click")
                : window.history.back());
          }),
          $(".box-nav li button").each(function (e, t) {
            $(t).attr("data-href") == o &&
              ($(".content-house").length ? $(".go-back") : $(t)).trigger(
                "click"
              );
          }),
          $(".sub-menu li button").each(function (e, t) {
            $(t).attr("data-href") == i &&
              ($(".content-house").length ? $(".go-back") : $(t)).trigger(
                "click"
              );
          }),
          $(".onarea").each(function (e, t) {
            $(t).attr("href") == o && $(t).trigger("click");
          })));
  }),
  !(function (f) {
    var g = {
      init: function (e) {
        return (
          (this.data("jqv") && null != this.data("jqv")) ||
            ((e = g._saveOptions(this, e)),
            f(".formError").live("click", function () {
              f(this).fadeOut(150, function () {
                f(this).parent(".formErrorOuter").remove(), f(this).remove();
              });
            })),
          this
        );
      },
      attach: function (e) {
        var t = this,
          e = e ? g._saveOptions(t, e) : t.data("jqv");
        t.find("[data-validation-engine*=validate]");
        return (
          e.binded ||
            ("bind" == e.bindMethod
              ? (t
                  .find("[class*=validate]")
                  .not("[type=checkbox]")
                  .not("[type=radio]")
                  .not(".datepicker")
                  .bind(e.validationEventTrigger, g._onFieldEvent),
                t
                  .find(
                    "[class*=validate][type=checkbox],[class*=validate][type=radio]"
                  )
                  .bind("click", g._onFieldEvent),
                t
                  .find("[class*=validate][class*=datepicker]")
                  .bind(
                    e.validationEventTrigger,
                    { delay: 300 },
                    g._onFieldEvent
                  ),
                t.bind("submit", g._onSubmitEvent))
              : "live" == e.bindMethod &&
                (t
                  .find("[class*=validate]")
                  .not("[type=checkbox]")
                  .not(".datepicker")
                  .live(e.validationEventTrigger, g._onFieldEvent),
                t
                  .find("[class*=validate][type=checkbox]")
                  .live("click", g._onFieldEvent),
                t
                  .find("[class*=validate][class*=datepicker]")
                  .live(
                    e.validationEventTrigger,
                    { delay: 300 },
                    g._onFieldEvent
                  ),
                t.live("submit", g._onSubmitEvent)),
            (e.binded = !0),
            e.autoPositionUpdate &&
              f(window).bind(
                "resize",
                { noAnimation: !0, formElem: t },
                g.updatePromptsPosition
              )),
          this
        );
      },
      detach: function () {
        var e = this,
          t = e.data("jqv");
        return (
          t.binded &&
            (e
              .find("[class*=validate]")
              .not("[type=checkbox]")
              .unbind(t.validationEventTrigger, g._onFieldEvent),
            e
              .find(
                "[class*=validate][type=checkbox],[class*=validate][type=radio]"
              )
              .unbind("click", g._onFieldEvent),
            e.unbind("submit", g.onAjaxFormComplete),
            e
              .find("[class*=validate]")
              .not("[type=checkbox]")
              .die(t.validationEventTrigger, g._onFieldEvent),
            e
              .find("[class*=validate][type=checkbox]")
              .die("click", g._onFieldEvent),
            e.die("submit", g.onAjaxFormComplete),
            e.removeData("jqv"),
            t.autoPositionUpdate &&
              f(window).unbind("resize", g.updatePromptsPosition)),
          this
        );
      },
      validate: function () {
        return g._validateFields(this);
      },
      validateField: function (e) {
        var t = f(this).data("jqv"),
          e = g._validateField(f(e), t);
        return (
          t.onSuccess && 0 == t.InvalidFields.length
            ? t.onSuccess()
            : t.onFailure && 0 < t.InvalidFields.length && t.onFailure(),
          e
        );
      },
      validateform: function () {
        return g._onSubmitEvent.call(this);
      },
      updatePromptsPosition: function (e) {
        e && this == window
          ? ((t = e.data.formElem), (o = e.data.noAnimation))
          : (t = f(this.closest("form")));
        var o,
          t,
          s = t.data("jqv");
        return (
          t
            .find("[class*=validate]")
            .not(":hidden")
            .not(":disabled")
            .each(function () {
              var e = f(this),
                t = g._getPrompt(e),
                i = f(t).find(".formErrorContent").html();
              t && g._updatePrompt(e, f(t), i, void 0, !1, s, o);
            }),
          this
        );
      },
      showPrompt: function (e, t, i, o) {
        var s =
          (s = this.closest("form").data("jqv")) || g._saveOptions(this, s);
        return (
          i && (s.promptPosition = i),
          (s.showArrow = 1 == o),
          g._showPrompt(this, e, t, !1, s),
          this
        );
      },
      hidePrompt: function () {
        var e = "." + g._getClassName(f(this).attr("id")) + "formError";
        return (
          f(e).fadeTo("fast", 0.3, function () {
            f(this).parent(".formErrorOuter").remove(), f(this).remove();
          }),
          this
        );
      },
      hide: function () {
        var e = f(this).is("form")
          ? "parentForm" + g._getClassName(f(this).attr("id"))
          : g._getClassName(f(this).attr("id")) + "formError";
        return (
          f("." + e).fadeTo("fast", 0.3, function () {
            f(this).parent(".formErrorOuter").remove(), f(this).remove();
          }),
          this
        );
      },
      hideAll: function () {
        return (
          f(".formError").fadeTo("fast", 0.3, function () {
            f(this).parent(".formErrorOuter").remove(), f(this).remove();
          }),
          this
        );
      },
      _onFieldEvent: function (e) {
        var t = f(this),
          i = t.closest("form").data("jqv");
        window.setTimeout(
          function () {
            g._validateField(t, i),
              0 == i.InvalidFields.length && i.onSuccess
                ? i.onSuccess()
                : 0 < i.InvalidFields.length && i.onFailure && i.onFailure();
          },
          e.data ? e.data.delay : 0
        );
      },
      _onSubmitEvent: function () {
        var e = f(this),
          t = e.data("jqv"),
          i = g._validateFields(e, !0);
        return i && t.ajaxFormValidation
          ? (g._validateFormWithAjax(e, t), !1)
          : t.onValidationComplete
          ? (t.onValidationComplete(e, i), !1)
          : i;
      },
      _checkAjaxStatus: function (e) {
        var i = !0;
        return (
          f.each(e.ajaxValidCache, function (e, t) {
            if (!t) return (i = !1);
          }),
          i
        );
      },
      _validateFields: function (e, t) {
        var i = e.data("jqv"),
          o = !1,
          s = (e.trigger("jqv.form.validating"), null);
        if (
          (e
            .find("[class*=validate]")
            .not(":hidden")
            .not(":disabled")
            .each(function () {
              var e = f(this);
              if (
                ((o |= g._validateField(e, i, t)),
                e.focus(),
                i.doNotShowAllErrosOnSubmit)
              )
                return !1;
              o && null == s && (s = e);
            }),
          e.trigger("jqv.form.result", [o]),
          o)
        ) {
          if (i.scroll) {
            var e = s.offset().top,
              n = s.offset().left,
              a = i.promptPosition;
            if (
              ("bottomRight" !=
                (a =
                  "string" == typeof a && -1 != a.indexOf(":")
                    ? a.substring(0, a.indexOf(":"))
                    : a) &&
                "bottomLeft" != a &&
                (e = g._getPrompt(s).offset().top),
              i.isOverflown)
            ) {
              a = f(i.overflownDIV);
              if (!a.length) return !1;
              (e += a.scrollTop() + -parseInt(a.offset().top) - 5),
                f(i.overflownDIV + ":not(:animated)").animate(
                  { scrollTop: e },
                  1100
                );
            } else
              f("html:not(:animated),body:not(:animated)").animate(
                { scrollTop: e, scrollLeft: n },
                1100,
                function () {
                  i.focusFirstField && s.focus();
                }
              );
          } else i.focusFirstField && s.focus();
          return !1;
        }
        return !0;
      },
      _validateFormWithAjax: function (r, l) {
        var e = r.serialize(),
          t = l.ajaxFormValidationURL || r.attr("action");
        f.ajax({
          type: "GET",
          url: t,
          cache: !1,
          dataType: "json",
          data: e,
          form: r,
          methods: g,
          options: l,
          beforeSend: function () {
            return l.onBeforeAjaxFormValidation(r, l);
          },
          error: function (e, t) {
            g._ajaxError(e, t);
          },
          success: function (e) {
            if (!0 !== e) {
              for (var t = !1, i = 0; i < e.length; i++) {
                var o,
                  s,
                  n = e[i],
                  a = n[0],
                  a = f(f("#" + a)[0]);
                1 == a.length &&
                  ((o = n[2]),
                  1 == n[1]
                    ? "" != o && o
                      ? (l.allrules[o] &&
                          (s = l.allrules[o].alertTextOk) &&
                          (o = s),
                        g._showPrompt(a, o, "pass", !1, l, !0))
                      : g._closePrompt(a)
                    : ((t |= !0),
                      l.allrules[o] && (s = l.allrules[o].alertText) && (o = s),
                      g._showPrompt(a, o, "", !1, l, !0)));
              }
              l.onAjaxFormComplete(!t, r, e, l);
            } else l.onAjaxFormComplete(!0, r, "", l);
          },
        });
      },
      _validateField: function (e, t, i) {
        e.attr("id") ||
          f.error(
            "jQueryValidate: an ID attribute is required for this field: " +
              e.attr("name") +
              " class:" +
              e.attr("class")
          );
        var o = e.attr("class"),
          o = /validate\[(.*)\]/.exec(o);
        if (!o) return !1;
        for (
          var s = o[1].split(/\[|,|\]/),
            n = !1,
            a = e.attr("name"),
            r = "",
            l = !1,
            c = ((t.isError = !1), (t.showArrow = !0), f(e.closest("form"))),
            d = 0;
          d < s.length;
          d++
        ) {
          s[d] = s[d].replace(" ", "");
          var h = void 0;
          switch (s[d]) {
            case "required":
              (l = !0), (h = g._required(e, s, d, t));
              break;
            case "custom":
              h = g._customRegex(e, s, d, t);
              break;
            case "groupRequired":
              var u = "[class*=" + s[d + 1] + "]";
              if ((p = c.find(u).eq(0))[0] != e[0]) {
                g._validateField(p, t, i), (t.showArrow = !0);
                continue;
              }
              (h = g._groupRequired(e, s, d, t)) && (l = !0),
                (t.showArrow = !1);
              break;
            case "ajax":
              i || (g._ajax(e, s, d, t), (n = !0));
              break;
            case "minSize":
              h = g._minSize(e, s, d, t);
              break;
            case "maxSize":
              h = g._maxSize(e, s, d, t);
              break;
            case "min":
              h = g._min(e, s, d, t);
              break;
            case "max":
              h = g._max(e, s, d, t);
              break;
            case "past":
              h = g._past(e, s, d, t);
              break;
            case "future":
              h = g._future(e, s, d, t);
              break;
            case "dateRange":
              var u = "[class*=" + s[d + 1] + "]",
                p = c.find(u).eq(0),
                m = c.find(u).eq(1);
              (h =
                p[0].value || m[0].value ? g._dateRange(p, m, s, d, t) : h) &&
                (l = !0),
                (t.showArrow = !1);
              break;
            case "dateTimeRange":
              (u = "[class*=" + s[d + 1] + "]"),
                (p = c.find(u).eq(0)),
                (m = c.find(u).eq(1));
              (h =
                p[0].value || m[0].value
                  ? g._dateTimeRange(p, m, s, d, t)
                  : h) && (l = !0),
                (t.showArrow = !1);
              break;
            case "maxCheckbox":
              (h = g._maxCheckbox(c, e, s, d, t)),
                (e = f(c.find("input[name='" + a + "']")));
              break;
            case "minCheckbox":
              (h = g._minCheckbox(c, e, s, d, t)),
                (e = f(c.find("input[name='" + a + "']")));
              break;
            case "equals":
              h = g._equals(e, s, d, t);
              break;
            case "funcCall":
              h = g._funcCall(e, s, d, t);
              break;
            case "creditCard":
              h = g._creditCard(e, s, d, t);
          }
          void 0 !== h && ((r += h + "<br/>"), (t.isError = !0));
        }
        l || "" != e.val() || (t.isError = !1);
        (o = e.prop("type")),
          ("radio" == o || "checkbox" == o) &&
            1 < c.find("input[name='" + a + "']").size() &&
            ((e = f(c.find("input[name='" + a + "'][type!=hidden]:first"))),
            (t.showArrow = !1)),
          "text" == o &&
            1 < c.find("input[name='" + a + "']").size() &&
            ((e = f(c.find("input[name='" + a + "'][type!=hidden]:first"))),
            (t.showArrow = !1)),
          t.isError ? g._showPrompt(e, r, "", !1, t) : n || g._closePrompt(e),
          n || e.trigger("jqv.field.result", [e, t.isError, r]),
          (o = f.inArray(e[0], t.InvalidFields));
        return (
          -1 == o
            ? t.isError && t.InvalidFields.push(e[0])
            : t.isError || t.InvalidFields.splice(o, 1),
          t.isError
        );
      },
      _required: function (e, t, i, o) {
        switch (e.prop("type")) {
          case "text":
          case "password":
          case "textarea":
          case "file":
          default:
            if (e.val()) break;
            return o.allrules[t[i]].alertText;
          case "radio":
          case "checkbox":
            var s = e.closest("form"),
              n = e.attr("name");
            if (0 == s.find("input[name='" + n + "']:checked").size())
              return 1 == s.find("input[name='" + n + "']").size()
                ? o.allrules[t[i]].alertTextCheckboxe
                : o.allrules[t[i]].alertTextCheckboxMultiple;
            break;
          case "select-one":
            if (e.val()) break;
            return o.allrules[t[i]].alertText;
          case "select-multiple":
            if (e.find("option:selected").val()) break;
            return o.allrules[t[i]].alertText;
        }
      },
      _groupRequired: function (e, t, i, o) {
        var s = "[class*=" + t[i + 1] + "]",
          n = !1;
        if (
          (e
            .closest("form")
            .find(s)
            .each(function () {
              if (!g._required(f(this), t, i, o)) return !(n = !0);
            }),
          !n)
        )
          return o.allrules[t[i]].alertText;
      },
      _customRegex: function (e, t, i, o) {
        (t = t[i + 1]), (i = o.allrules[t]);
        if (i) {
          i = i.regex;
          if (i)
            return new RegExp(i).test(e.val())
              ? void 0
              : o.allrules[t].alertText;
          alert("jqv:custom regex not found " + t);
        } else alert("jqv:custom rule not found " + t);
      },
      _funcCall: function (e, t, i, o) {
        var s = t[i + 1],
          s = window[s] || o.customFunctions[s];
        if ("function" == typeof s) return s(e, t, i, o);
      },
      _equals: function (e, t, i, o) {
        t = t[i + 1];
        if (e.val() != f("#" + t).val()) return o.allrules.equals.alertText;
      },
      _maxSize: function (e, t, i, o) {
        t = t[i + 1];
        if (t < e.val().length)
          return (i = o.allrules.maxSize).alertText + t + i.alertText2;
      },
      _minSize: function (e, t, i, o) {
        t = t[i + 1];
        if (e.val().length < t)
          return (i = o.allrules.minSize).alertText + t + i.alertText2;
      },
      _min: function (e, t, i, o) {
        t = parseFloat(t[i + 1]);
        if (parseFloat(e.val()) < t)
          return (i = o.allrules.min).alertText2
            ? i.alertText + t + i.alertText2
            : i.alertText + t;
      },
      _max: function (e, t, i, o) {
        t = parseFloat(t[i + 1]);
        if (t < parseFloat(e.val()))
          return (i = o.allrules.max).alertText2
            ? i.alertText + t + i.alertText2
            : i.alertText + t;
      },
      _past: function (e, t, i, o) {
        var t = t[i + 1],
          i = "now" == t.toLowerCase() ? new Date() : g._parseDate(t);
        if (i < g._parseDate(e.val()))
          return (t = o.allrules.past).alertText2
            ? t.alertText + g._dateToString(i) + t.alertText2
            : t.alertText + g._dateToString(i);
      },
      _future: function (e, t, i, o) {
        var t = t[i + 1],
          i = "now" == t.toLowerCase() ? new Date() : g._parseDate(t);
        if (g._parseDate(e.val()) < i)
          return (t = o.allrules.future).alertText2
            ? t.alertText + g._dateToString(i) + t.alertText2
            : t.alertText + g._dateToString(i);
      },
      _isDate: function (e) {
        return !!new RegExp(
          /^\d{4}[\/\-](0?[1-9]|1[012])[\/\-](0?[1-9]|[12][0-9]|3[01])$|^(?:(?:(?:0?[13578]|1[02])(\/|-)31)|(?:(?:0?[1,3-9]|1[0-2])(\/|-)(?:29|30)))(\/|-)(?:[1-9]\d\d\d|\d[1-9]\d\d|\d\d[1-9]\d|\d\d\d[1-9])$|^(?:(?:0?[1-9]|1[0-2])(\/|-)(?:0?[1-9]|1\d|2[0-8]))(\/|-)(?:[1-9]\d\d\d|\d[1-9]\d\d|\d\d[1-9]\d|\d\d\d[1-9])$|^(0?2(\/|-)29)(\/|-)(?:(?:0[48]00|[13579][26]00|[2468][048]00)|(?:\d\d)?(?:0[48]|[2468][048]|[13579][26]))$/
        ).test(e);
      },
      _isDateTime: function (e) {
        return !!new RegExp(
          /^\d{4}[\/\-](0?[1-9]|1[012])[\/\-](0?[1-9]|[12][0-9]|3[01])\s+(1[012]|0?[1-9]){1}:(0?[1-5]|[0-6][0-9]){1}:(0?[0-6]|[0-6][0-9]){1}\s+(am|pm|AM|PM){1}$|^(?:(?:(?:0?[13578]|1[02])(\/|-)31)|(?:(?:0?[1,3-9]|1[0-2])(\/|-)(?:29|30)))(\/|-)(?:[1-9]\d\d\d|\d[1-9]\d\d|\d\d[1-9]\d|\d\d\d[1-9])$|^((1[012]|0?[1-9]){1}\/(0?[1-9]|[12][0-9]|3[01]){1}\/\d{2,4}\s+(1[012]|0?[1-9]){1}:(0?[1-5]|[0-6][0-9]){1}:(0?[0-6]|[0-6][0-9]){1}\s+(am|pm|AM|PM){1})$/
        ).test(e);
      },
      _dateCompare: function (e, t) {
        return new Date(e.toString()) < new Date(t.toString());
      },
      _dateRange: function (e, t, i, o, s) {
        return !((!e[0].value && t[0].value) || (e[0].value && !t[0].value)) &&
          g._isDate(e[0].value) &&
          g._isDate(t[0].value) &&
          g._dateCompare(e[0].value, t[0].value)
          ? void 0
          : s.allrules[i[o]].alertText + s.allrules[i[o]].alertText2;
      },
      _dateTimeRange: function (e, t, i, o, s) {
        return !((!e[0].value && t[0].value) || (e[0].value && !t[0].value)) &&
          g._isDateTime(e[0].value) &&
          g._isDateTime(t[0].value) &&
          g._dateCompare(e[0].value, t[0].value)
          ? void 0
          : s.allrules[i[o]].alertText + s.allrules[i[o]].alertText2;
      },
      _maxCheckbox: function (e, t, i, o, s) {
        (i = i[o + 1]), (o = t.attr("name"));
        if (i < e.find("input[name='" + o + "']:checked").size())
          return (
            (s.showArrow = !1),
            s.allrules.maxCheckbox.alertText2
              ? s.allrules.maxCheckbox.alertText +
                " " +
                i +
                " " +
                s.allrules.maxCheckbox.alertText2
              : s.allrules.maxCheckbox.alertText
          );
      },
      _minCheckbox: function (e, t, i, o, s) {
        (i = i[o + 1]), (o = t.attr("name"));
        if (e.find("input[name='" + o + "']:checked").size() < i)
          return (
            (s.showArrow = !1),
            s.allrules.minCheckbox.alertText +
              " " +
              i +
              " " +
              s.allrules.minCheckbox.alertText2
          );
      },
      _creditCard: function (e, t, i, o) {
        var s = !1,
          n = e.val().replace(/ +/g, "").replace(/-+/g, ""),
          e = n.length;
        if (14 <= e && e <= 16 && 0 < parseInt(n)) {
          for (
            var a, r = 0, i = e - 1, l = 1, c = new String();
            (a = parseInt(n.charAt(i))),
              (c += l++ % 2 == 0 ? 2 * a : a),
              0 <= --i;

          );
          for (i = 0; i < c.length; i++) r += parseInt(c.charAt(i));
          s = r % 10 == 0;
        }
        if (!s) return o.allrules.creditCard.alertText;
      },
      _ajax: function (t, e, i, a) {
        var e = e[i + 1],
          r = a.allrules[e],
          e = r.extraData,
          o = r.extraDataDynamic,
          e = e || "";
        if (o) {
          for (var s = [], n = String(o).split(","), i = 0; i < n.length; i++) {
            var l,
              c = n[i];
            f(c).length &&
              ((l = t.closest("form").find(c).val()),
              (c = c.replace("#", "") + "=" + escape(l)),
              s.push(c));
          }
          o = s.join("&");
        } else o = "";
        a.isError ||
          f.ajax({
            type: "GET",
            url: r.url,
            cache: !1,
            dataType: "json",
            data:
              "fieldId=" +
              t.attr("id") +
              "&fieldValue=" +
              t.val() +
              "&extraData=" +
              e +
              "&" +
              o,
            field: t,
            rule: r,
            methods: g,
            options: a,
            beforeSend: function () {
              var e = r.alertTextLoad;
              e && g._showPrompt(t, e, "load", !0, a);
            },
            error: function (e, t) {
              g._ajaxError(e, t);
            },
            success: function (e) {
              var t,
                i,
                o,
                s = e[0],
                n = f(f("#" + s)[0]);
              1 == n.length &&
                ((t = e[1]),
                (i = e[2]),
                t
                  ? (void 0 !== a.ajaxValidCache[s] &&
                      (a.ajaxValidCache[s] = !0),
                    i
                      ? a.allrules[i] &&
                        (o = a.allrules[i].alertTextOk) &&
                        (i = o)
                      : (i = r.alertTextOk),
                    i ? g._showPrompt(n, i, "pass", !0, a) : g._closePrompt(n))
                  : ((a.ajaxValidCache[s] = !1),
                    (a.isError = !0),
                    i
                      ? a.allrules[i] &&
                        (o = a.allrules[i].alertText) &&
                        (i = o)
                      : (i = r.alertText),
                    g._showPrompt(n, i, "", !0, a))),
                n.trigger("jqv.field.result", [n, !a.isError, i]);
            },
          });
      },
      _ajaxError: function (e, t) {
        0 == e.status && null == t
          ? alert("The page is not served from a server! ajax call failed")
          : "undefined" != typeof console &&
            console.log("Ajax error: " + e.status + " " + t);
      },
      _dateToString: function (e) {
        return e.getFullYear() + "-" + (e.getMonth() + 1) + "-" + e.getDate();
      },
      _parseDate: function (e) {
        var t = e.split("-");
        return t == e && (t = e.split("/")), new Date(t[0], t[1] - 1, t[2]);
      },
      _showPrompt: function (e, t, i, o, s, n) {
        var a = g._getPrompt(e);
        (a = n ? !1 : a)
          ? g._updatePrompt(e, a, t, i, o, s)
          : g._buildPrompt(e, t, i, o, s);
      },
      _buildPrompt: function (e, t, i, o, s) {
        var n = f("<div>");
        switch (
          (n.addClass(g._getClassName(e.attr("id")) + "formError"),
          e.is(":input") &&
            n.addClass(
              "parentForm" + g._getClassName(e.parents("form").attr("id"))
            ),
          n.addClass("formError"),
          i)
        ) {
          case "pass":
            n.addClass("greenPopup");
            break;
          case "load":
            n.addClass("blackPopup");
            break;
          default:
            s.InvalidCount++;
        }
        o && n.addClass("ajaxed");
        f("<div>").addClass("formErrorContent").html(t).appendTo(n);
        s.showArrow &&
          (f("<div>").addClass("formErrorArrow"),
          "string" ==
            typeof (i = e.data("promptPosition") || s.promptPosition) &&
            -1 != i.indexOf(":") &&
            (i = i.substring(0, i.indexOf(":")))),
          s.relative
            ? ((o = f("<span>")
                .css("position", "relative")
                .css("vertical-align", "top")
                .addClass("formErrorOuter")
                .append(n.css("position", "absolute"))),
              e.before(o))
            : s.isOverflown
            ? e.before(n)
            : f("body").append(n);
        t = g._calculatePosition(e, n, s);
        return (
          n
            .css({
              top: t.callerTopPosition,
              left: t.callerleftPosition,
              marginTop: t.marginTopSize,
              opacity: 0,
            })
            .data("callerField", e),
          s.autoHidePrompt &&
            setTimeout(function () {
              n.animate({ opacity: 0 }, function () {
                n.closest(".formErrorOuter").remove(), n.remove();
              });
            }, s.autoHideDelay),
          n.animate({ opacity: 0.87 })
        );
      },
      _updatePrompt: function (e, t, i, o, s, n, a) {
        t &&
          (void 0 !== o &&
            ("pass" == o
              ? t.addClass("greenPopup")
              : t.removeClass("greenPopup"),
            "load" == o
              ? t.addClass("blackPopup")
              : t.removeClass("blackPopup")),
          s ? t.addClass("ajaxed") : t.removeClass("ajaxed"),
          t.find(".formErrorContent").html(i),
          (o = g._calculatePosition(e, t, n)),
          (css = {
            top: o.callerTopPosition,
            left: o.callerleftPosition,
            marginTop: o.marginTopSize,
          }),
          a ? t.css(css) : t.animate(css));
      },
      _closePrompt: function (e) {
        var t = g._getPrompt(e);
        t &&
          t.fadeTo("fast", 0, function () {
            t.parent(".formErrorOuter").remove(), t.remove();
          });
      },
      closePrompt: function (e) {
        return g._closePrompt(e);
      },
      _getPrompt: function (e) {
        (e = g._getClassName(e.attr("id")) + "formError"),
          (e = f("." + g._escapeExpression(e))[0]);
        if (e) return f(e);
      },
      _escapeExpression: function (e) {
        return e.replace(/([#;&,\.\+\*\~':"\!\^$\[\]\(\)=>\|])/g, "\\$1");
      },
      isRTL: function (e) {
        var t = f(document),
          i = f("body"),
          e =
            (e && e.hasClass("rtl")) ||
            (e && "rtl" === (e.attr("dir") || "").toLowerCase()) ||
            t.hasClass("rtl") ||
            "rtl" === (t.attr("dir") || "").toLowerCase() ||
            i.hasClass("rtl") ||
            "rtl" === (i.attr("dir") || "").toLowerCase();
        return Boolean(e);
      },
      _calculatePosition: function (e, t, i) {
        var o,
          s,
          n,
          a,
          r = e.width(),
          l = t.height(),
          c = i.isOverflown || i.relative,
          i =
            ((n = c
              ? ((o = s = 0), -l)
              : ((o = (n = e.offset()).top), (s = n.left), 0)),
            e.data("promptPosition") || i.promptPosition),
          d = "",
          h = 0,
          u = 0;
        if (
          ("string" == typeof i &&
            -1 != i.indexOf(":") &&
            ((d = i.substring(i.indexOf(":") + 1)),
            (i = i.substring(0, i.indexOf(":"))),
            -1 != d.indexOf(",") &&
              ((a = d.substring(d.indexOf(",") + 1)),
              (d = d.substring(0, d.indexOf(","))),
              (u = parseInt(a)),
              isNaN(u) && (u = 0)),
            (h = parseInt(d)),
            isNaN(d) && (d = 0)),
          g.isRTL(e))
        )
          switch (i) {
            default:
            case "topLeft":
              c
                ? (s -= t.width() - 30)
                : ((s -= t.width() - 30), (o += -l - 2));
              break;
            case "topRight":
              c ? (s += r - t.width()) : ((s += r - t.width()), (o += -l - 2));
              break;
            case "centerRight":
              c
                ? ((o = e.outerHeight()), (s = e.outerWidth(1) + 5))
                : (s += e.outerWidth() + 5);
              break;
            case "centerLeft":
              s -= t.width() + 2;
              break;
            case "bottomLeft":
              (s += 30 - t.width()), (o = o + e.height() + 15);
              break;
            case "bottomRight":
              (s += r - t.width()), (o += e.height() + 15);
          }
        else
          switch (i) {
            default:
            case "topRight":
              c ? (s += r - 30) : ((s += r - 30), (o += -l - 2));
              break;
            case "topLeft":
              o += -l - 10;
              break;
            case "centerRight":
              c
                ? ((o = e.outerHeight()), (s = e.outerWidth(1) + 5))
                : (s += e.outerWidth() + 5);
              break;
            case "centerLeft":
              s -= t.width() + 2;
              break;
            case "bottomLeft":
              o = o + e.height() + 15;
              break;
            case "bottomRight":
              (s += r - 30), (o += e.height() + 5);
          }
        return {
          callerTopPosition: (o += u) + "px",
          callerleftPosition: (s += h) + "px",
          marginTopSize: n + "px",
        };
      },
      _saveOptions: function (e, t) {
        f.validationEngineLanguage
          ? (i = f.validationEngineLanguage.allRules)
          : f.error(
              "jQuery.validationEngine rules are not loaded, plz add localization files to the page"
            ),
          (f.validationEngine.defaults.allrules = i);
        var i = f.extend(!0, {}, f.validationEngine.defaults, t);
        return (
          (jim = i).isOverflown && (i.relative = !0),
          i.relative && (i.isOverflown = !0),
          e.data("jqv", i),
          i
        );
      },
      _getClassName: function (e) {
        if (e) return e.replace(/:/g, "_").replace(/\./g, "_");
      },
    };
    (f.fn.validationEngine = function (e) {
      var t = f(this);
      return (
        !!t[0] &&
        ("string" == typeof e && "_" != e.charAt(0) && g[e]
          ? ("showPrompt" != e &&
              "hidePrompt" != e &&
              "hide" != e &&
              "hideAll" != e &&
              g.init.apply(t),
            g[e].apply(t, Array.prototype.slice.call(arguments, 1)))
          : "object" != typeof e && e
          ? void f.error(
              "Method " + e + " does not exist in jQuery.validationEngine"
            )
          : (g.init.apply(t, arguments), g.attach.apply(t)))
      );
    }),
      (f.validationEngine = {
        defaults: {
          validationEventTrigger: "blur",
          scroll: !0,
          focusFirstField: !0,
          promptPosition: "topRight",
          bindMethod: "bind",
          inlineAjax: !1,
          ajaxFormValidation: !1,
          ajaxFormValidationURL: !1,
          onAjaxFormComplete: f.noop,
          onBeforeAjaxFormValidation: f.noop,
          onValidationComplete: !1,
          relative: !1,
          isOverflown: !1,
          overflownDIV: "",
          doNotShowAllErrosOnSubmit: !1,
          binded: !1,
          showArrow: !0,
          isError: !1,
          ajaxValidCache: {},
          autoPositionUpdate: !1,
          InvalidFields: [],
          onSuccess: !1,
          onFailure: !1,
          autoHidePrompt: !1,
          autoHideDelay: 1e4,
        },
      }),
      f(function () {
        f.validationEngine.defaults.promptPosition = g.isRTL()
          ? "topLeft"
          : "topRight";
      });
  })(jQuery),
  eval(
    (function (e, t, i, o, s) {
      if (
        ((o = function (e) {
          return (
            (e < 53 ? "" : o(parseInt(e / 53))) +
            (35 < (e %= 53) ? String.fromCharCode(e + 29) : e.toString(36))
          );
        }),
        !"".replace(/^/, String))
      ) {
        for (; t--; ) s[o(t)] = i[t] || o(t);
        (i = [
          function (e) {
            return s[e];
          },
        ]),
          (o = function () {
            return "\\w+";
          }),
          (t = 1);
      }
      for (; t--; )
        i[t] && (e = e.replace(new RegExp("\\b" + o(t) + "\\b", "g"), i[t]));
      return e;
    })(
      '(2($){$.c.f=2(p){p=$.d({g:"!@#$%^&*()+=[]\\\\\\\';,/{}|\\":<>?~`.- ",4:"",9:""},p);7 3.b(2(){5(p.G)p.4+="Q";5(p.w)p.4+="n";s=p.9.z(\'\');x(i=0;i<s.y;i++)5(p.g.h(s[i])!=-1)s[i]="\\\\"+s[i];p.9=s.O(\'|\');6 l=N M(p.9,\'E\');6 a=p.g+p.4;a=a.H(l,\'\');$(3).J(2(e){5(!e.r)k=o.q(e.K);L k=o.q(e.r);5(a.h(k)!=-1)e.j();5(e.u&&k==\'v\')e.j()});$(3).B(\'D\',2(){7 F})})};$.c.I=2(p){6 8="n";8+=8.P();p=$.d({4:8},p);7 3.b(2(){$(3).f(p)})};$.c.t=2(p){6 m="A";p=$.d({4:m},p);7 3.b(2(){$(3).f(p)})}})(C);',
      53,
      "||function|this|nchars|if|var|return|az|allow|ch|each|fn|extend||alphanumeric|ichars|indexOf||preventDefault||reg|nm|abcdefghijklmnopqrstuvwxyz|String||fromCharCode|charCode||alpha|ctrlKey||allcaps|for|length|split|1234567890|bind|jQuery|contextmenu|gi|false|nocaps|replace|numeric|keypress|which|else|RegExp|new|join|toUpperCase|ABCDEFGHIJKLMNOPQRSTUVWXYZ".split(
        "|"
      ),
      0,
      {}
    )
  );
var httpserver = $(".httpserver").text();
function validatecontact() {
  hidemsg();
  var e = !0,
    t = checkNull(
      "name",
      $("#name").attr("data-error"),
      $("#name").attr("data-default"),
      "40",
      "-270"
    ),
    i = checkNull(
      "comments",
      $("#comments").attr("data-error"),
      $("#comments").attr("data-default"),
      "40",
      "-270"
    ),
    o = checkPhone(
      "phone",
      $("#phone").attr("data-error"),
      $("#phone").attr("data-default"),
      "40",
      "-270"
    ),
    s = checkMail(
      "email",
      $("#email").attr("data-error"),
      $("#email").attr("data-default"),
      "40",
      "-270"
    );
  return (
    (t && i && o && s) ||
      ($(".contact-form").length &&
        ((t = $(".contact-form").offset().top - 80),
        $("html, body").animate({ scrollTop: t }, 1e3, "easeInOutExpo")),
      (e = !1),
      setTimeout(hideerror, 5e3)),
    e
  );
}
function validateregister() {
  hidemsg();
  var e = !0,
    t = checkNull(
      "nameregister",
      $("#nameregister").attr("data-error"),
      $("#nameregister").attr("data-default"),
      "40",
      "-270"
    ),
    i = checkPhone(
      "phoneregister",
      $("#phoneregister").attr("data-error"),
      $("#phoneregister").attr("data-default"),
      "40",
      "-270"
    ),
    o = checkMail(
      "emailregister",
      $("#emailregister").attr("data-error"),
      $("#emailregister").attr("data-default"),
      "40",
      "-270"
    );
  return (
    (t && i && o) ||
      ($(".register-form").length &&
        ((t = $(".register-form").offset().top - 80),
        $("html, body").animate({ scrollTop: t }, 1e3, "easeInOutExpo")),
      (e = !1),
      setTimeout(hideerror, 5e3)),
    e
  );
}
$("#btn-contact-submit").click(function () {
  var e;
  return (
    1 == validatecontact()
      ? ($("#btn-contact-submit").attr("disabled", "disabled"),
        $("#btn-contact-submit").css("pointer-events", "none"),
        $(".loadx").length ||
          $("body").append('<div class="loadx" style="display:block"></div>'),
        (e = $("#contact").serialize()),
        $.ajax({
          type: "POST",
          url: httpserver + "send-contact.html",
          data: e,
          dataType: "json",
          success: function (e) {
            $(".loadx").remove(),
              "200" == e.status
                ? (document.getElementById("contact").reset(),
                  (window.location = httpserver + "thank-you.html"))
                : $(".overlay-dark").after(
                    "<div  class='contact-success color-red'>" +
                      e.message +
                      "</div>"
                  ),
              grecaptcha.reset(),
              $("#btn-contact-submit").removeAttr("disabled"),
              $("#btn-contact-submit").css("pointer-events", "auto"),
              setTimeout(hidemsg, 5e3);
          },
        }))
      : $(".formError").click(function () {
          $(this).remove();
        }),
    !1
  );
}),
  $("#btn-contact-reset").click(function () {
    hidemsg(), hideerror();
  }),
  $("#phone").numeric(),
  $("#contact").keydown(function (e) {
    $("textarea").is(":focus") ||
      (13 == e.keyCode && $("#btn-contact-submit").trigger("click"));
  }),
  $("#btn-register-submit").click(function () {
    var e;
    return (
      1 == validateregister()
        ? ($("#btn-register-submit").attr("disabled", "disabled"),
          $("#btn-register-submit").css("pointer-events", "none"),
          $(".loadx").length ||
            $("body").append('<div class="loadx" style="display:block"></div>'),
          (e = $("#register").serialize()),
          $.ajax({
            type: "POST",
            url: httpserver + "send-register-ajax.html",
            data: e,
            dataType: "json",
            success: function (e) {
              $(".loadx").remove(),
                "200" == e.status
                  ? ((window.location = httpserver + "thank-you.html"),
                    document.getElementById("register").reset(),
                    $(".register-form .close").trigger("click"),
                    $(".holder.hide").removeClass("hide"),
                    $(".overlay-dark").after(
                      "<div  class='contact-success color-blue'>" +
                        e.message +
                        "</div>"
                    ))
                  : $(".overlay-dark").after(
                      "<div  class='contact-success color-red'>" +
                        e.message +
                        "</div>"
                    ),
                $("#btn-register-submit").removeAttr("disabled"),
                $("#btn-register-submit").css("pointer-events", "auto"),
                setTimeout(hidemsg, 5e3);
            },
          }))
        : $(".formError").click(function () {
            $(this).remove();
          }),
      !1
    );
  }),
  $("#btn-register-reset").click(function () {
    hidemsg(), hideerror();
  }),
  $("#phoneregister").numeric(),
  $("#register").keydown(function (e) {
    $("textarea").is(":focus") ||
      (13 == e.keyCode && $("#btn-register-submit").trigger("click"));
  });
