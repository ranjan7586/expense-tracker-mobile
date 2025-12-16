import { StyleSheet, Text, View } from "react-native"

type Props = {}

function AboutUs({ }: Props) {
    return (
        <View>
            <Text style={styles.textStyle}>About Us</Text>
            <Text style={styles.textStyle}>Contact Us</Text>
        </View>
    )
}

export default AboutUs


const styles = StyleSheet.create({
    textStyle: {
        color: '#fff',
        fontSize: 32,
        fontWeight: 'bold',
        textAlign: 'center',
    }
})
