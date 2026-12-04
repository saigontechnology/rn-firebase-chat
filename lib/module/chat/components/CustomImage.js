"use strict";

import React from 'react';
import { useContext } from 'react';
import { Image } from 'react-native';
import { ChatContext } from '../ChatProvider';
import { jsx as _jsx } from "react/jsx-runtime";
export const CustomImage = props => {
  const {
    CustomImageComponent
  } = useContext(ChatContext);
  if (CustomImageComponent) {
    return /*#__PURE__*/_jsx(CustomImageComponent, {
      ...props
    });
  }
  return /*#__PURE__*/_jsx(Image, {
    ...props
  });
};