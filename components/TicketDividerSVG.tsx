import React from 'react';
import Svg, { Path, Circle } from 'react-native-svg';

const TicketDividerSVG = (props: React.ComponentProps<typeof Svg>) => (
  <Svg width={375} height={40} viewBox="0 0 375 40" fill="none" {...props}>
    <Path d="M20 20C20 31.0457 11.0457 40 0 40V0C11.0457 0 20 8.9543 20 20Z" fill="#000000"/>
    <Circle cx="34.4102" cy="20" r="6" fill="#000000"/>
    <Circle cx="54.8242" cy="20" r="6" fill="#000000"/>
    <Circle cx="75.2344" cy="20" r="6" fill="#000000"/>
    <Circle cx="95.6484" cy="20" r="6" fill="#000000"/>
    <Circle cx="116.059" cy="20" r="6" fill="#000000"/>
    <Circle cx="136.469" cy="20" r="6" fill="#000000"/>
    <Circle cx="156.883" cy="20" r="6" fill="#000000"/>
    <Circle cx="177.293" cy="20" r="6" fill="#000000"/>
    <Circle cx="197.707" cy="20" r="6" fill="#000000"/>
    <Circle cx="218.117" cy="20" r="6" fill="#000000"/>
    <Circle cx="238.531" cy="20" r="6" fill="#000000"/>
    <Circle cx="258.941" cy="20" r="6" fill="#000000"/>
    <Circle cx="279.352" cy="20" r="6" fill="#000000"/>
    <Circle cx="299.766" cy="20" r="6" fill="#000000"/>
    <Circle cx="320.176" cy="20" r="6" fill="#000000"/>
    <Circle cx="340.59" cy="20" r="6" fill="#000000"/>
    <Path d="M355 20C355 8.9543 363.954 -9.65645e-07 375 0L375 40C363.954 40 355 31.0457 355 20Z" fill="#000000"/>
  </Svg>
);

export default TicketDividerSVG; 