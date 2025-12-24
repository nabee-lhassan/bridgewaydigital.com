function isSmallScreen() {
    return window.matchMedia("(max-width: 767px)").matches;
}
function isTabletScreen() {
    return window.matchMedia("(max-width: 991px)").matches;
}
function isLargeScreen() {
    return window.matchMedia("(max-width: 1200px)").matches;
}