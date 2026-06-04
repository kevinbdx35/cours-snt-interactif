import React, { useState } from 'react';
import {
  Card,
  CardContent,
  Typography,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormControl,
  Button,
  Box,
  Alert,
  LinearProgress,
} from '@mui/material';
import { CheckCircle, Cancel } from '@mui/icons-material';

interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

interface QuizProps {
  title: string;
  questions: QuizQuestion[];
}

/**
 * Composant Quiz interactif avec correction immédiate
 * Affiche les questions une par une avec feedback instantané
 */
const Quiz: React.FC<QuizProps> = ({ title, questions }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string>('');
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);

  const handleAnswerChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSelectedAnswer(event.target.value);
  };

  const handleSubmit = () => {
    if (selectedAnswer === '') return;

    setAnswered(true);
    setShowResult(true);

    if (parseInt(selectedAnswer) === questions[currentQuestion].correctAnswer) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer('');
      setShowResult(false);
      setAnswered(false);
    }
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setSelectedAnswer('');
    setShowResult(false);
    setAnswered(false);
    setScore(0);
  };

  const isCorrect = showResult && parseInt(selectedAnswer) === questions[currentQuestion].correctAnswer;
  const progress = ((currentQuestion + 1) / questions.length) * 100;
  const isLastQuestion = currentQuestion === questions.length - 1;

  if (currentQuestion >= questions.length) {
    return (
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom align="center">
            {title} - Résultats
          </Typography>
          <Box textAlign="center" sx={{ mt: 3 }}>
            <Typography variant="h4" color="primary" gutterBottom>
              {score}/{questions.length}
            </Typography>
            <Typography variant="body1" sx={{ mb: 3 }}>
              {score === questions.length 
                ? 'Parfait ! Vous maîtrisez le sujet !' 
                : score >= questions.length * 0.7 
                ? 'Très bien ! Quelques points à revoir.'
                : 'Il est recommandé de relire le cours.'}
            </Typography>
            <Button 
              variant="contained" 
              onClick={handleRestart}
              size="large"
            >
              Recommencer le quiz
            </Button>
          </Box>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card sx={{ mb: 3 }}>
      <CardContent>
        <Typography variant="h5" gutterBottom>
          {title}
        </Typography>
        
        {/* Barre de progression */}
        <Box sx={{ mb: 2 }}>
          <Typography variant="body2" color="text.secondary" gutterBottom>
            Question {currentQuestion + 1} sur {questions.length}
          </Typography>
          <LinearProgress variant="determinate" value={progress} />
        </Box>

        {/* Question */}
        <Typography variant="h6" sx={{ mb: 3 }}>
          {questions[currentQuestion].question}
        </Typography>

        {/* Options de réponse */}
        <FormControl component="fieldset" fullWidth>
          <RadioGroup
            value={selectedAnswer}
            onChange={handleAnswerChange}
          >
            {questions[currentQuestion].options.map((option, index) => (
              <FormControlLabel
                key={index}
                value={index.toString()}
                control={<Radio />}
                label={option}
                disabled={answered}
                sx={{
                  mb: 1,
                  backgroundColor: 
                    showResult && index === questions[currentQuestion].correctAnswer
                      ? 'success.light'
                      : showResult && parseInt(selectedAnswer) === index && !isCorrect
                      ? 'error.light'
                      : 'transparent',
                  borderRadius: 1,
                  p: 1,
                }}
              />
            ))}
          </RadioGroup>
        </FormControl>

        {/* Feedback */}
        {showResult && (
          <Alert
            severity={isCorrect ? 'success' : 'error'}
            icon={isCorrect ? <CheckCircle /> : <Cancel />}
            sx={{ mt: 2, mb: 2 }}
          >
            <Typography variant="body2">
              {isCorrect ? 'Correct !' : 'Incorrect.'}
            </Typography>
            <Typography variant="body2" sx={{ mt: 1 }}>
              <strong>Explication :</strong> {questions[currentQuestion].explanation}
            </Typography>
          </Alert>
        )}

        {/* Boutons d'action */}
        <Box sx={{ mt: 3, display: 'flex', gap: 2 }}>
          {!showResult ? (
            <Button
              variant="contained"
              onClick={handleSubmit}
              disabled={selectedAnswer === ''}
            >
              Valider
            </Button>
          ) : (
            <Button
              variant="contained"
              onClick={isLastQuestion ? () => setCurrentQuestion(questions.length) : handleNext}
            >
              {isLastQuestion ? 'Voir les résultats' : 'Question suivante'}
            </Button>
          )}
        </Box>
      </CardContent>
    </Card>
  );
};

export default Quiz;