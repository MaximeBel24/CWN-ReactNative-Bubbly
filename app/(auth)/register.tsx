import React from 'react';
import {Text, View} from "react-native";
import ScreenWrapper from "@/components/ScreenWrapper";
import Typo from "@/components/Typo";
import {colors} from "@/constants/theme";

const Register = () => {
    return (
        <ScreenWrapper>
            <Typo color={colors.white}>Register</Typo>
        </ScreenWrapper>
    );
};

export default Register;