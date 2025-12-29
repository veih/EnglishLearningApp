import React, { useState, useEffect } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Alert,
  PermissionsAndroid,
  Platform,
  FlatList,
} from 'react-native';

import Voice from '@react-native-voice/voice';
import Tts from 'react-native-tts';

const App = () => {
  const [recognizedText, setRecognizedText] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [correction, setCorrection] = useState('');
  const [conversationHistory, setConversationHistory] = useState([]);
  const [currentPhrase, setCurrentPhrase] = useState('');
  
  // English phrases for practice
  const englishPhrases = [
    "Hello, how are you?",
    "My name is John.",
    "I like to learn English.",
    "What time is it?",
    "Where is the bathroom?",
    "I would like some water.",
    "Thank you very much.",
    "Excuse me, where is the station?",
    "How much does this cost?",
    "Can you help me?",
  ];
  
  useEffect(() => {
    // Request permissions for Android
    if (Platform.OS === 'android') {
      requestAndroidPermission();
    }
    
    // Setup voice recognition callbacks
    Voice.onSpeechStart = onSpeechStart;
    Voice.onSpeechRecognized = onSpeechRecognized;
    Voice.onSpeechEnd = onSpeechEnd;
    Voice.onSpeechError = onSpeechError;
    Voice.onSpeechResults = onSpeechResults;
    Voice.onSpeechPartialResults = onSpeechPartialResults;
    
    // Setup text-to-speech
    Tts.setDefaultLanguage('en-US');
    Tts.setDefaultRate(0.4);
    
    // Cleanup function
    return () => {
      Voice.destroy().then(Voice.removeAllListeners);
    };
  }, []);
  
  const requestAndroidPermission = async () => {
    try {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
        {
          title: 'Microphone Permission',
          message: 'App needs access to your microphone to recognize speech.',
          buttonNeutral: 'Ask Me Later',
          buttonNegative: 'Cancel',
          buttonPositive: 'OK',
        },
      );
      if (granted === PermissionsAndroid.RESULTS.GRANTED) {
        console.log('Microphone permission granted');
      } else {
        console.log('Microphone permission denied');
        Alert.alert('Permission Required', 'Microphone permission is required to use speech recognition.');
      }
    } catch (err) {
      console.warn(err);
    }
  };
  
  const onSpeechStart = (e: any) => {
    console.log('Speech started', e);
  };
  
  const onSpeechRecognized = (e: any) => {
    console.log('Speech recognized', e);
  };
  
  const onSpeechEnd = (e: any) => {
    console.log('Speech ended', e);
    setIsRecording(false);
  };
  
  const onSpeechError = (e: any) => {
    console.log('Speech error', e);
    setIsRecording(false);
    Alert.alert('Error', 'An error occurred during speech recognition.');
  };
  
  const onSpeechResults = (e: any) => {
    const text = e.value[0];
    setRecognizedText(text);
    
    // Add to conversation history
    const newEntry = {
      id: Date.now().toString(),
      userText: text,
      timestamp: new Date().toLocaleTimeString(),
    };
    setConversationHistory(prev => [newEntry, ...prev]);
    
    // Check for corrections
    checkForCorrections(text);
  };
  
  const onSpeechPartialResults = (e: any) => {
    setRecognizedText(e.value[0]);
  };
  
  const startRecording = async () => {
    try {
      await Voice.start('en-US');
      setIsRecording(true);
      setRecognizedText('');
      setCorrection('');
    } catch (error) {
      console.log(error);
    }
  };
  
  const stopRecording = async () => {
    try {
      await Voice.stop();
      setIsRecording(false);
    } catch (error) {
      console.log(error);
    }
  };
  
  const checkForCorrections = (text: string) => {
    // Simple grammar and pronunciation correction logic
    let correctedText = text;
    let hasCorrections = false;
    
    // Convert to lowercase for easier comparison
    const lowerText = text.toLowerCase();
    
    // Example corrections - in a real app, this would use more sophisticated NLP
    if (lowerText.includes('i is')) {
      correctedText = text.replace(/i is/gi, 'I am');
      hasCorrections = true;
    }
    
    if (lowerText.includes('he are')) {
      correctedText = text.replace(/he are/gi, 'he is');
      hasCorrections = true;
    }
    
    if (lowerText.includes('she can't no')) {
      correctedText = text.replace(/she can't no/gi, 'she can\'t');
      hasCorrections = true;
    }
    
    // Check if the user said something that doesn't make sense
    if (!hasCorrections) {
      // Basic vocabulary check
      const commonMistakes = [
        { wrong: 'very much good', correct: 'very good' },
        { wrong: 'I have 20 years', correct: 'I am 20 years old' },
        { wrong: 'I am agree', correct: 'I agree' },
        { wrong: 'I have understand', correct: 'I understand' },
      ];
      
      for (const mistake of commonMistakes) {
        if (lowerText.includes(mistake.wrong.toLowerCase())) {
          correctedText = text.replace(new RegExp(mistake.wrong, 'gi'), mistake.correct);
          hasCorrections = true;
          break;
        }
      }
    }
    
    if (hasCorrections) {
      setCorrection(`Did you mean: "${correctedText}"?`);
    } else {
      // Positive feedback if no errors found
      setCorrection('Great job! Your English sounds good!');
      
      // Speak the phrase back to reinforce learning
      Tts.speak(text);
    }
  };
  
  const speakPhrase = (phrase: string) => {
    setCurrentPhrase(phrase);
    Tts.speak(phrase);
  };
  
  const clearHistory = () => {
    setConversationHistory([]);
  };
  
  const renderHistoryItem = ({ item }: any) => (
    <View style={styles.historyItemContainer}>
      <Text style={styles.historyText}>{item.userText}</Text>
      <Text style={styles.timestampText}>{item.timestamp}</Text>
    </View>
  );
  
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <ScrollView contentContainerStyle={styles.contentContainer}>
        <View style={styles.headerContainer}>
          <Text style={styles.header}>English Learning App</Text>
          <Text style={styles.subHeader}>Practice speaking and get corrections</Text>
        </View>
        
        <View style={styles.practiceSection}>
          <Text style={styles.sectionTitle}>Practice Phrases</Text>
          <FlatList
            data={englishPhrases}
            horizontal={true}
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({ item }) => (
              <TouchableOpacity 
                style={styles.phraseButton}
                onPress={() => speakPhrase(item)}
              >
                <Text style={styles.phraseText}>{item}</Text>
              </TouchableOpacity>
            )}
          />
        </View>
        
        <View style={styles.recordingSection}>
          <Text style={styles.sectionTitle}>Record Your Voice</Text>
          
          <TouchableOpacity 
            style={[styles.recordButton, isRecording && styles.recordingActive]}
            onPress={isRecording ? stopRecording : startRecording}
          >
            <Text style={styles.recordButtonText}>
              {isRecording ? 'Stop Recording' : 'Start Recording'}
            </Text>
          </TouchableOpacity>
          
          <View style={styles.textContainer}>
            <Text style={styles.textLabel}>You said:</Text>
            <Text style={styles.recognizedText}>{recognizedText || 'Press the button and speak...'}</Text>
          </View>
          
          {correction ? (
            <View style={styles.correctionContainer}>
              <Text style={styles.correctionLabel}>Correction:</Text>
              <Text style={styles.correctionText}>{correction}</Text>
            </View>
          ) : null}
        </View>
        
        <View style={styles.historySection}>
          <View style={styles.historyHeader}>
            <Text style={styles.sectionTitle}>Your Practice History</Text>
            <TouchableOpacity onPress={clearHistory}>
              <Text style={styles.clearHistoryText}>Clear</Text>
            </TouchableOpacity>
          </View>
          
          {conversationHistory.length > 0 ? (
            <FlatList
              data={conversationHistory.slice(0, 10)} // Show last 10 entries
              keyExtractor={(item) => item.id}
              renderItem={renderHistoryItem}
              showsVerticalScrollIndicator={false}
            />
          ) : (
            <Text style={styles.emptyHistoryText}>No practice history yet. Start speaking to see your progress!</Text>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  contentContainer: {
    padding: 16,
  },
  headerContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  subHeader: {
    fontSize: 16,
    color: '#666',
  },
  practiceSection: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 10,
  },
  phraseButton: {
    backgroundColor: '#4CAF50',
    padding: 10,
    marginRight: 10,
    borderRadius: 8,
    minWidth: 150,
  },
  phraseText: {
    color: 'white',
    textAlign: 'center',
  },
  recordingSection: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 10,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  recordButton: {
    backgroundColor: '#2196F3',
    padding: 15,
    borderRadius: 30,
    alignItems: 'center',
    marginVertical: 10,
  },
  recordingActive: {
    backgroundColor: '#f44336',
  },
  recordButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  textContainer: {
    marginVertical: 15,
  },
  textLabel: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
    marginBottom: 5,
  },
  recognizedText: {
    fontSize: 16,
    color: '#666',
    lineHeight: 22,
  },
  correctionContainer: {
    backgroundColor: '#E3F2FD',
    padding: 12,
    borderRadius: 8,
    marginTop: 10,
  },
  correctionLabel: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1976D2',
    marginBottom: 5,
  },
  correctionText: {
    fontSize: 16,
    color: '#333',
    lineHeight: 22,
  },
  historySection: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  historyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  clearHistoryText: {
    color: '#f44336',
    fontWeight: '500',
  },
  historyItemContainer: {
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  historyText: {
    fontSize: 16,
    color: '#333',
  },
  timestampText: {
    fontSize: 12,
    color: '#999',
    marginTop: 3,
  },
  emptyHistoryText: {
    fontStyle: 'italic',
    color: '#999',
    textAlign: 'center',
    paddingVertical: 20,
  },
});

export default App;
