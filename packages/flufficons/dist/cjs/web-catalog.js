"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.findStarter = void 0;
const designs = new Map([
    ["rocket-launch", () => Promise.resolve().then(() => __importStar(require("./icons/rocket-launch.definition.js"))).then(module => module.default)],
    ["bell", () => Promise.resolve().then(() => __importStar(require("./icons/bell.definition.js"))).then(module => module.default)],
    ["heart", () => Promise.resolve().then(() => __importStar(require("./icons/heart.definition.js"))).then(module => module.default)],
    ["paper-plane", () => Promise.resolve().then(() => __importStar(require("./icons/paper-plane.definition.js"))).then(module => module.default)],
    ["lightning", () => Promise.resolve().then(() => __importStar(require("./icons/lightning.definition.js"))).then(module => module.default)],
    ["camera", () => Promise.resolve().then(() => __importStar(require("./icons/camera.definition.js"))).then(module => module.default)],
    ["globe", () => Promise.resolve().then(() => __importStar(require("./icons/globe.definition.js"))).then(module => module.default)],
    ["music-notes", () => Promise.resolve().then(() => __importStar(require("./icons/music-notes.definition.js"))).then(module => module.default)],
    ["chat-bubble", () => Promise.resolve().then(() => __importStar(require("./icons/chat-bubble.definition.js"))).then(module => module.default)],
    ["aperture", () => Promise.resolve().then(() => __importStar(require("./icons/aperture.definition.js"))).then(module => module.default)],
    ["shopping-bag", () => Promise.resolve().then(() => __importStar(require("./icons/shopping-bag.definition.js"))).then(module => module.default)],
    ["cursor-click", () => Promise.resolve().then(() => __importStar(require("./icons/cursor-click.definition.js"))).then(module => module.default)],
    ["sparkle", () => Promise.resolve().then(() => __importStar(require("./icons/sparkle.definition.js"))).then(module => module.default)],
    ["map-pin", () => Promise.resolve().then(() => __importStar(require("./icons/map-pin.definition.js"))).then(module => module.default)],
    ["headphones", () => Promise.resolve().then(() => __importStar(require("./icons/headphones.definition.js"))).then(module => module.default)],
    ["lock-key", () => Promise.resolve().then(() => __importStar(require("./icons/lock-key.definition.js"))).then(module => module.default)],
    ["calendar-check", () => Promise.resolve().then(() => __importStar(require("./icons/calendar-check.definition.js"))).then(module => module.default)],
    ["coffee", () => Promise.resolve().then(() => __importStar(require("./icons/coffee.definition.js"))).then(module => module.default)],
    ["cloud-sun", () => Promise.resolve().then(() => __importStar(require("./icons/cloud-sun.definition.js"))).then(module => module.default)],
    ["palette", () => Promise.resolve().then(() => __importStar(require("./icons/palette.definition.js"))).then(module => module.default)],
    ["game-controller", () => Promise.resolve().then(() => __importStar(require("./icons/game-controller.definition.js"))).then(module => module.default)],
    ["wallet", () => Promise.resolve().then(() => __importStar(require("./icons/wallet.definition.js"))).then(module => module.default)],
    ["leaf", () => Promise.resolve().then(() => __importStar(require("./icons/leaf.definition.js"))).then(module => module.default)],
    ["book-open", () => Promise.resolve().then(() => __importStar(require("./icons/book-open.definition.js"))).then(module => module.default)],
    ["gear", () => Promise.resolve().then(() => __importStar(require("./icons/gear.definition.js"))).then(module => module.default)],
    ["ecg", () => Promise.resolve().then(() => __importStar(require("./icons/ecg.definition.js"))).then(module => module.default)],
    ["house", () => Promise.resolve().then(() => __importStar(require("./icons/house.definition.js"))).then(module => module.default)],
    ["magnifying-glass", () => Promise.resolve().then(() => __importStar(require("./icons/magnifying-glass.definition.js"))).then(module => module.default)],
    ["sliders-horizontal", () => Promise.resolve().then(() => __importStar(require("./icons/sliders-horizontal.definition.js"))).then(module => module.default)],
    ["list", () => Promise.resolve().then(() => __importStar(require("./icons/list.definition.js"))).then(module => module.default)],
    ["funnel", () => Promise.resolve().then(() => __importStar(require("./icons/funnel.definition.js"))).then(module => module.default)],
    ["arrow-right", () => Promise.resolve().then(() => __importStar(require("./icons/arrow-right.definition.js"))).then(module => module.default)],
    ["arrows-clockwise", () => Promise.resolve().then(() => __importStar(require("./icons/arrows-clockwise.definition.js"))).then(module => module.default)],
    ["check-circle", () => Promise.resolve().then(() => __importStar(require("./icons/check-circle.definition.js"))).then(module => module.default)],
    ["x-circle", () => Promise.resolve().then(() => __importStar(require("./icons/x-circle.definition.js"))).then(module => module.default)],
    ["copy", () => Promise.resolve().then(() => __importStar(require("./icons/copy.definition.js"))).then(module => module.default)],
    ["link", () => Promise.resolve().then(() => __importStar(require("./icons/link.definition.js"))).then(module => module.default)],
    ["trash", () => Promise.resolve().then(() => __importStar(require("./icons/trash.definition.js"))).then(module => module.default)],
    ["download", () => Promise.resolve().then(() => __importStar(require("./icons/download.definition.js"))).then(module => module.default)],
    ["upload", () => Promise.resolve().then(() => __importStar(require("./icons/upload.definition.js"))).then(module => module.default)],
    ["bookmark-simple", () => Promise.resolve().then(() => __importStar(require("./icons/bookmark-simple.definition.js"))).then(module => module.default)],
    ["share-network", () => Promise.resolve().then(() => __importStar(require("./icons/share-network.definition.js"))).then(module => module.default)],
    ["envelope-open", () => Promise.resolve().then(() => __importStar(require("./icons/envelope-open.definition.js"))).then(module => module.default)],
    ["phone-call", () => Promise.resolve().then(() => __importStar(require("./icons/phone-call.definition.js"))).then(module => module.default)],
    ["megaphone", () => Promise.resolve().then(() => __importStar(require("./icons/megaphone.definition.js"))).then(module => module.default)],
    ["user-circle", () => Promise.resolve().then(() => __importStar(require("./icons/user-circle.definition.js"))).then(module => module.default)],
    ["users-three", () => Promise.resolve().then(() => __importStar(require("./icons/users-three.definition.js"))).then(module => module.default)],
    ["hand-waving", () => Promise.resolve().then(() => __importStar(require("./icons/hand-waving.definition.js"))).then(module => module.default)],
    ["thumbs-up", () => Promise.resolve().then(() => __importStar(require("./icons/thumbs-up.definition.js"))).then(module => module.default)],
    ["smiley", () => Promise.resolve().then(() => __importStar(require("./icons/smiley.definition.js"))).then(module => module.default)],
    ["play-circle", () => Promise.resolve().then(() => __importStar(require("./icons/play-circle.definition.js"))).then(module => module.default)],
    ["pause-circle", () => Promise.resolve().then(() => __importStar(require("./icons/pause-circle.definition.js"))).then(module => module.default)],
    ["speaker-high", () => Promise.resolve().then(() => __importStar(require("./icons/speaker-high.definition.js"))).then(module => module.default)],
    ["video-camera", () => Promise.resolve().then(() => __importStar(require("./icons/video-camera.definition.js"))).then(module => module.default)],
    ["microphone", () => Promise.resolve().then(() => __importStar(require("./icons/microphone.definition.js"))).then(module => module.default)],
    ["image", () => Promise.resolve().then(() => __importStar(require("./icons/image.definition.js"))).then(module => module.default)],
    ["film-strip", () => Promise.resolve().then(() => __importStar(require("./icons/film-strip.definition.js"))).then(module => module.default)],
    ["shopping-cart", () => Promise.resolve().then(() => __importStar(require("./icons/shopping-cart.definition.js"))).then(module => module.default)],
    ["credit-card", () => Promise.resolve().then(() => __importStar(require("./icons/credit-card.definition.js"))).then(module => module.default)],
    ["receipt", () => Promise.resolve().then(() => __importStar(require("./icons/receipt.definition.js"))).then(module => module.default)],
    ["tag", () => Promise.resolve().then(() => __importStar(require("./icons/tag.definition.js"))).then(module => module.default)],
    ["package", () => Promise.resolve().then(() => __importStar(require("./icons/package.definition.js"))).then(module => module.default)],
    ["gift", () => Promise.resolve().then(() => __importStar(require("./icons/gift.definition.js"))).then(module => module.default)],
    ["storefront", () => Promise.resolve().then(() => __importStar(require("./icons/storefront.definition.js"))).then(module => module.default)],
    ["coins", () => Promise.resolve().then(() => __importStar(require("./icons/coins.definition.js"))).then(module => module.default)],
    ["chart-bar", () => Promise.resolve().then(() => __importStar(require("./icons/chart-bar.definition.js"))).then(module => module.default)],
    ["compass", () => Promise.resolve().then(() => __importStar(require("./icons/compass.definition.js"))).then(module => module.default)],
    ["bicycle", () => Promise.resolve().then(() => __importStar(require("./icons/bicycle.definition.js"))).then(module => module.default)],
    ["airplane", () => Promise.resolve().then(() => __importStar(require("./icons/airplane.definition.js"))).then(module => module.default)],
    ["train", () => Promise.resolve().then(() => __importStar(require("./icons/train.definition.js"))).then(module => module.default)],
    ["car", () => Promise.resolve().then(() => __importStar(require("./icons/car.definition.js"))).then(module => module.default)],
    ["suitcase", () => Promise.resolve().then(() => __importStar(require("./icons/suitcase.definition.js"))).then(module => module.default)],
    ["desktop", () => Promise.resolve().then(() => __importStar(require("./icons/desktop.definition.js"))).then(module => module.default)],
    ["device-mobile", () => Promise.resolve().then(() => __importStar(require("./icons/device-mobile.definition.js"))).then(module => module.default)],
    ["wifi-high", () => Promise.resolve().then(() => __importStar(require("./icons/wifi-high.definition.js"))).then(module => module.default)],
    ["battery-charging", () => Promise.resolve().then(() => __importStar(require("./icons/battery-charging.definition.js"))).then(module => module.default)],
    ["database", () => Promise.resolve().then(() => __importStar(require("./icons/database.definition.js"))).then(module => module.default)],
    ["code", () => Promise.resolve().then(() => __importStar(require("./icons/code.definition.js"))).then(module => module.default)],
    ["keyboard", () => Promise.resolve().then(() => __importStar(require("./icons/keyboard.definition.js"))).then(module => module.default)],
    ["plug", () => Promise.resolve().then(() => __importStar(require("./icons/plug.definition.js"))).then(module => module.default)],
    ["folder", () => Promise.resolve().then(() => __importStar(require("./icons/folder.definition.js"))).then(module => module.default)],
    ["file-text", () => Promise.resolve().then(() => __importStar(require("./icons/file-text.definition.js"))).then(module => module.default)],
    ["clipboard-text", () => Promise.resolve().then(() => __importStar(require("./icons/clipboard-text.definition.js"))).then(module => module.default)],
    ["notebook", () => Promise.resolve().then(() => __importStar(require("./icons/notebook.definition.js"))).then(module => module.default)],
    ["pencil-ruler", () => Promise.resolve().then(() => __importStar(require("./icons/pencil-ruler.definition.js"))).then(module => module.default)],
    ["paint-brush", () => Promise.resolve().then(() => __importStar(require("./icons/paint-brush.definition.js"))).then(module => module.default)],
    ["scissors", () => Promise.resolve().then(() => __importStar(require("./icons/scissors.definition.js"))).then(module => module.default)],
    ["stack", () => Promise.resolve().then(() => __importStar(require("./icons/stack.definition.js"))).then(module => module.default)],
    ["magic-wand", () => Promise.resolve().then(() => __importStar(require("./icons/magic-wand.definition.js"))).then(module => module.default)],
    ["sun-horizon", () => Promise.resolve().then(() => __importStar(require("./icons/sun-horizon.definition.js"))).then(module => module.default)],
    ["drop", () => Promise.resolve().then(() => __importStar(require("./icons/drop.definition.js"))).then(module => module.default)],
    ["flower", () => Promise.resolve().then(() => __importStar(require("./icons/flower.definition.js"))).then(module => module.default)],
    ["fire", () => Promise.resolve().then(() => __importStar(require("./icons/fire.definition.js"))).then(module => module.default)],
    ["first-aid-kit", () => Promise.resolve().then(() => __importStar(require("./icons/first-aid-kit.definition.js"))).then(module => module.default)],
    ["pill", () => Promise.resolve().then(() => __importStar(require("./icons/pill.definition.js"))).then(module => module.default)],
    ["stethoscope", () => Promise.resolve().then(() => __importStar(require("./icons/stethoscope.definition.js"))).then(module => module.default)],
    ["trophy", () => Promise.resolve().then(() => __importStar(require("./icons/trophy.definition.js"))).then(module => module.default)],
    ["pizza", () => Promise.resolve().then(() => __importStar(require("./icons/pizza.definition.js"))).then(module => module.default)],
    ["lightbulb", () => Promise.resolve().then(() => __importStar(require("./icons/lightbulb.definition.js"))).then(module => module.default)],
    ["wrench", () => Promise.resolve().then(() => __importStar(require("./icons/wrench.definition.js"))).then(module => module.default)],
]);
const findStarter = name => designs.get(name);
exports.findStarter = findStarter;
