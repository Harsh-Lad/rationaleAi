# Demo Sample Files - Quick Reference

Ready-to-use text samples for testing RationaleAI's bias detection.

## Files Overview

| File | Category | Expected Tone Level | Best For Testing |
|------|----------|-------------------|------------------|
| `opinionated-sample.txt` | Opinionated | 4 | Opinion vs. Fact detection |
| `emotional-sample.txt` | Emotional | 4 | Emotional language detection |
| `balanced-sample.txt` | Balanced | 2 | Multiple perspectives recognition |
| `neutral-sample.txt` | Neutral/Default | 3 | General analysis |

## How to Use

### Quick Copy-Paste Method
1. Open any `.txt` file
2. Copy entire contents (Ctrl+A, Ctrl+C)
3. Go to http://localhost:3000/analyze
4. Select "Text" input method
5. Paste (Ctrl+V) and click "Analyze Text"

### Create PDFs from Samples
1. Open any `.txt` file
2. Print to PDF (Ctrl+P, then "Save as PDF")
3. Upload the PDF file to test PDF extraction

### Create Images from Samples
1. Open any `.txt` file
2. Take a screenshot (Windows: Win+Shift+S, Mac: Cmd+Shift+4)
3. Capture the text clearly
4. Upload the image to test OCR extraction

## Expected Results

### Opinionated Sample
- **Detected Keywords**: best, worst, amazing, terrible, everyone knows, obviously, clearly, always
- **Tone Level**: 4 (Noticeable Bias)
- **Message**: Explains difference between opinions and facts
- **Character Says**: "The writer uses words like 'amazing', 'terrible', or 'everyone knows' which tell us how THEY feel..."

### Emotional Sample
- **Detected Keywords**: shocking, devastating, incredible, unbelievable, alarming, frightening, outrageous
- **Tone Level**: 4 (Noticeable Bias)
- **Message**: Discusses emotional language and its influence
- **Character Says**: "This writing uses words that are meant to make you feel strong emotions..."

### Balanced Sample
- **Detected Keywords**: however, on the other hand, some argue, others believe, according to, research shows
- **Tone Level**: 2 (Mostly Balanced)
- **Message**: Praises balanced presentation
- **Character Says**: "Great news! This writing shows different sides of the topic..."

### Neutral Sample
- **Detected Keywords**: None of the above
- **Tone Level**: 3 (Some Bias)
- **Message**: General awareness about perspectives
- **Character Says**: "Every person who writes something has their own way of seeing the world..."

## Testing Workflow

1. **Start with Opinionated** - Most dramatic response, good for first demo
2. **Try Emotional** - Shows different type of bias detection
3. **Test Balanced** - Demonstrates positive feedback for good content
4. **End with Neutral** - Shows default behavior

## Pro Tips

- **Character Animation**: Watch Ollie the Owl think before showing results
- **Progress Bar**: Notice the 3-step flow (Upload → Thinking → Results)
- **Tone Meter**: Visual indicator fills up based on tone level
- **Multiple Cards**: Results are revealed with staggered animations
- **Analyze Another**: Click button at bottom to reset and try a new sample

## Combining Samples

Try mixing content to see which category wins:
```
First paragraph from emotional-sample.txt
Second paragraph from balanced-sample.txt
```
Result: Likely "Emotional" since emotional keywords are weighted higher

## Quick Demo Script

For showing the platform to others:

1. **Home Page** (30 seconds)
   - Show friendly characters and features
   - Click "Start Analyzing"

2. **Text Input** (1 minute)
   - Select "Text" method
   - Paste opinionated-sample.txt
   - Click "Analyze Text"

3. **Watch Magic** (2 seconds)
   - Progress indicator appears
   - Ollie thinks

4. **Results** (1 minute)
   - Character explains findings
   - Cards reveal with animations
   - Tone meter shows level 4
   - Read through explanations

5. **Try Another** (repeat)
   - Click "Analyze Another"
   - Test different sample or input method

## Troubleshooting

**"Text must be at least 50 characters"**
- Samples are all long enough, but if you edit them, keep them over 50 chars

**Results seem wrong**
- Check which keywords are in your text
- Remember: 2+ opinion words = opinionated, 1+ emotional word = emotional

**Want to test errors?**
- Submit text with less than 50 characters
- Try invalid YouTube URL: `https://youtube.com/invalid`
- Upload a .txt file to PDF input (should fail)

---

Ready to demo! 🚀
