const fs = require('fs');
const path = require('path');
const https = require('https');

// Read .env file manually
const envPath = path.join(__dirname, '..', '.env');
const envContent = fs.readFileSync(envPath, 'utf8');
const apiKeyMatch = envContent.match(/GEMINI_API_KEY=(.+)/);
const apiKey = apiKeyMatch ? apiKeyMatch[1].trim() : '';

async function listModels() {
  try {
    console.log('Fetching available Gemini models...\n');

    const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`;

    const response = await fetch(url);
    const data = await response.json();

    if (data.error) {
      throw new Error(data.error.message);
    }

    if (!data.models || data.models.length === 0) {
      console.log('No models found.');
      return;
    }

    console.log('Available Models:');
    console.log('='.repeat(80));

    data.models.forEach((model, index) => {
      console.log(`\n${index + 1}. Model Name: ${model.name}`);
      console.log(`   Display Name: ${model.displayName || 'N/A'}`);
      console.log(`   Description: ${model.description || 'N/A'}`);
      console.log(`   Supported Methods: ${model.supportedGenerationMethods?.join(', ') || 'N/A'}`);
      console.log(`   Input Token Limit: ${model.inputTokenLimit || 'N/A'}`);
      console.log(`   Output Token Limit: ${model.outputTokenLimit || 'N/A'}`);
    });

    console.log('\n' + '='.repeat(80));
    console.log('\n📝 MODELS THAT SUPPORT generateContent:');
    console.log('-'.repeat(80));

    const generateContentModels = data.models.filter(m =>
      m.supportedGenerationMethods?.includes('generateContent')
    );

    generateContentModels.forEach((model) => {
      console.log(`✓ ${model.name}`);
    });

    console.log('\n' + '='.repeat(80));
    console.log('\n💡 To use a model, copy its full name (e.g., "models/gemini-1.5-pro")');
    console.log('   and update it in lib/ai/gemini-service.ts (without the "models/" prefix)\n');

  } catch (error) {
    console.error('Error fetching models:', error.message);
    console.error('\nPossible issues:');
    console.error('1. Invalid API key');
    console.error('2. API key doesn\'t have permission to list models');
    console.error('3. Network connection issues');
    console.error('\nYour API key:', apiKey ? `Found (${apiKey.substring(0, 10)}...)` : 'Not found');
  }
}

listModels();
