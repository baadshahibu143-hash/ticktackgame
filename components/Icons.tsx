import React from "react";
import type { PropsWithChildren } from "react";

import FontAwesome from 'react-native-vector-icons/FontAwesome';



type IconsProps = PropsWithChildren<{
    name: string
}>

const Icon = ({ name }: IconsProps) => {
    switch (name) {
        case 'circle':
            return <FontAwesome name="circle-thin" size={20} color="red" />;
        case 'cross':
            return <FontAwesome name="times" size={20} color="grey" />;
        default:
             return <FontAwesome name="pencil" size={20} color="#ODODOD" />;
    }
};

export default Icon;
