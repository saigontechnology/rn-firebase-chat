"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.ChatErrorBoundary = void 0;
var _react = require("react");
class ChatErrorBoundary extends _react.Component {
  state = {
    hasError: false
  };
  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      error
    };
  }
  componentDidCatch(error, errorInfo) {
    console.error('Chat Error Boundary caught an error:', error, errorInfo);
    this.props.onError?.(error, errorInfo);
  }
  render() {
    if (this.state.hasError) {
      return this.props.fallback || null;
    }
    return this.props.children;
  }
}
exports.ChatErrorBoundary = ChatErrorBoundary;