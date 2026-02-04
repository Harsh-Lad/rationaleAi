# Demo Data for Testing RationaleAI

Use these sample texts and resources to test the platform's bias detection capabilities.

---

## Text Input Samples

### 1. Opinionated Text (Triggers "Opinionated" Response)

**Title:** The Best Video Game Ever

```
This is clearly the best video game ever made! Everyone knows that this game is amazing and anyone who disagrees is obviously wrong. The graphics are the worst part, but that doesn't matter because the story is incredible. This is definitely the greatest achievement in gaming history, and it's terrible that more people don't recognize this obvious fact. Always remember: this game is the best, and nothing will ever compare to it.
```

**Expected Result:**
- Tone Level: 4 (Noticeable Bias)
- Detects: "best", "worst", "everyone knows", "obviously", "clearly", "always"

---

### 2. Emotional Text (Triggers "Emotional" Response)

**Title:** Breaking News Report

```
This is absolutely shocking news that has left the community devastated. The incredible turn of events is truly unbelievable and has created an alarming situation. This frightening development is outrageous and has sparked incredible concern among residents. The devastating impact of these events cannot be overstated, and the shocking revelations continue to emerge.
```

**Expected Result:**
- Tone Level: 4 (Noticeable Bias)
- Detects: "shocking", "devastating", "incredible", "unbelievable", "alarming", "frightening", "outrageous"

---

### 3. Balanced Text (Triggers "Balanced" Response)

**Title:** Climate Change Discussion

```
The topic of renewable energy presents multiple perspectives. Some researchers argue that solar power is the most viable solution for reducing carbon emissions. However, others believe that nuclear energy offers a more reliable baseload power source. According to recent studies, wind energy has shown promising results in certain regions, while on the other hand, critics point to its intermittent nature as a concern. Some experts suggest a mixed approach combining various energy sources, whereas opponents of this view advocate for focusing resources on a single technology. The debate continues as research shows both benefits and challenges for each approach.
```

**Expected Result:**
- Tone Level: 2 (Mostly Balanced)
- Detects: "however", "on the other hand", "some argue", "others believe", "according to", "research shows"

---

### 4. Default/Neutral Text (Triggers "Default" Response)

**Title:** Technology in Education

```
Many schools are adopting tablets and laptops for classroom learning. Teachers report that students engage with digital content differently than traditional textbooks. The shift toward technology-based education has changed how lessons are delivered. Students can access a wider range of resources through internet-connected devices. Some schools provide devices to students, while others have bring-your-own-device policies. The integration of technology continues to evolve in educational settings.
```

**Expected Result:**
- Tone Level: 3 (Some Bias)
- General response for content without strong indicators

---

## YouTube Video Suggestions

Test YouTube transcript extraction with these videos (must have English captions):

### Educational Videos (Usually Balanced)
1. **TED-Ed Videos**: Search "TED-Ed" - most have captions
   - Example: Any TED-Ed animated explainer
2. **Crash Course**: Search "Crash Course World History"
   - Usually provides multiple perspectives

### News/Opinion Videos (May Show Bias)
1. **News Commentary**: Search for political commentary channels
2. **Product Reviews**: Tech review videos often show preference
3. **Documentary Clips**: Search "short documentary climate change"

**Test URLs Format:**
- `https://www.youtube.com/watch?v=VIDEO_ID`
- `https://youtu.be/VIDEO_ID`

**Note:** If a video doesn't have captions, the extraction will fail with a friendly error message.

---

## PDF Document Samples

### Create Sample PDFs

**Option 1: Convert Demo Texts to PDF**
1. Copy any text sample above
2. Paste into Microsoft Word or Google Docs
3. Export/Save as PDF
4. Upload to platform

**Option 2: Use Existing PDFs**
- News articles saved as PDF
- Blog posts exported to PDF
- Academic paper abstracts
- Opinion pieces from websites

**PDF Requirements:**
- Max size: 10MB
- Must contain extractable text (not scanned images)
- `.pdf` extension required

---

## Image Samples with Text

### Create Test Images

**Option 1: Screenshot Text**
1. Take a screenshot of any text sample above
2. Save as JPG or PNG
3. Upload to platform

**Option 2: Create Simple Graphics**
Using any image editor:
1. Create a white background (800x600px)
2. Add text in large, clear font (Arial, size 48+)
3. Use text from samples above
4. Save as PNG or JPG

**Option 3: Photograph Printed Text**
- Print any sample text
- Take a clear, well-lit photo
- Make sure text is legible
- Upload JPG/PNG

**Image Requirements:**
- Formats: JPG, PNG only
- Max size: 5MB
- Text should be clear and legible
- Higher contrast = better OCR results

---

## Quick Test Scenarios

### Scenario 1: Complete Text Flow
1. Navigate to `/analyze`
2. Select "Text" input
3. Copy "Opinionated Text" sample
4. Paste and click "Analyze Text"
5. Watch Ollie think, then explain results

### Scenario 2: YouTube Analysis
1. Select "YouTube" input
2. Find a TED-Ed video with captions
3. Paste the URL
4. Wait for transcript extraction and analysis

### Scenario 3: PDF Upload
1. Create PDF from "Balanced Text" sample
2. Select "PDF" input
3. Drag and drop or click to upload
4. View extraction progress and analysis

### Scenario 4: Image OCR
1. Screenshot "Emotional Text" sample
2. Select "Image" input
3. Upload screenshot
4. Watch OCR extraction and bias detection

---

## Expected Behavior by Category

| Category | Keywords Detected | Tone Level | Character Response |
|----------|------------------|------------|-------------------|
| **Opinionated** | best, worst, amazing, terrible, everyone knows, obviously | 4 | Explains opinion vs. fact |
| **Emotional** | shocking, devastating, incredible, unbelievable | 4 | Discusses emotional language |
| **Balanced** | however, on the other hand, some argue, research shows | 2 | Praises balanced approach |
| **Default** | None of above | 3 | General bias awareness |

---

## Testing Tips

1. **Mix Keywords**: Try combining different keyword types to see which category wins
2. **Long Text**: The more keywords, the more likely to trigger that category
3. **Short Text**: Minimum 50 characters required for analysis
4. **Error Testing**:
   - Try invalid YouTube URLs
   - Upload non-PDF files to PDF input
   - Upload non-image files to image input
   - Submit empty text

5. **Session Reset**: Refresh page to clear all data (tests session-only storage)

---

## Character Responses Reference

### Ollie's Personality
- Wise and thoughtful
- Explains concepts gently
- Never judgmental
- Encourages critical thinking

### Common Phrases You'll See
- "Let me think about this..."
- "I've finished analyzing the content!"
- "Here's what that means..."
- "Why this matters..."
- "Finding balance..."

---

## Troubleshooting Demo Data

### If Analysis Seems Wrong
The mock AI uses simple keyword detection. If results seem unexpected:
- Check if your text contains more keywords from one category
- Try texts with clearer bias indicators
- Remember: It's a mock system for MVP demonstration

### If Extraction Fails
- **YouTube**: Video must have English captions
- **PDF**: Must be text-based, not scanned image
- **Image**: Text must be clear and high-contrast

---

## Creating Your Own Test Cases

**Formula for Opinionated Text:**
Use 2+ of these words: best, worst, amazing, terrible, everyone knows, obviously, clearly, always, never

**Formula for Emotional Text:**
Use 1+ of these words: shocking, outrageous, devastating, incredible, unbelievable, frightening, alarming

**Formula for Balanced Text:**
Use 2+ of these phrases: however, on the other hand, some argue, others believe, according to, research shows

**Formula for Default:**
Avoid all the above keywords, write neutral descriptive text

---

Happy Testing! 🎉
