// Simple prompt optimization engine
const optimizePrompt = (originalPrompt) => {
    if (!originalPrompt || originalPrompt.trim().length < 5) {
        return "Please enter a valid prompt (at least 5 characters).";
    }

    // Analyze the prompt and add optimization elements
    const improvements = [];
    
    // Add context and role
    improvements.push("Act as an expert in your field.");
    
    // Add the core request with structure
    improvements.push("\nTask: " + originalPrompt);
    
    // Add output format guidance
    improvements.push("\nPlease provide:");
    improvements.push("- Clear, detailed explanation");
    improvements.push("- Practical examples where relevant");
    improvements.push("- Step-by-step breakdown if applicable");
    
    // Add quality constraints
    improvements.push("\nConstraints:");
    improvements.push("- Use clear, professional language");
    improvements.push("- Be specific and actionable");
    improvements.push("- Avoid generic statements");
    
    // Check for specific patterns and add relevant improvements
    const lower = originalPrompt.toLowerCase();
    
    if (lower.includes('write') || lower.includes('create')) {
        improvements.push("\nFor written content:");
        improvements.push("- Target audience: [specify your audience]");
        improvements.push("- Tone: [professional/casual/technical]");
        improvements.push("- Length: [specify word count if needed]");
    }
    
    if (lower.includes('code') || lower.includes('program')) {
        improvements.push("\nFor code:");
        improvements.push("- Include comments explaining key sections");
        improvements.push("- Follow best practices and design patterns");
        improvements.push("- Add error handling where appropriate");
    }
    
    if (lower.includes('analyze') || lower.includes('review')) {
        improvements.push("\nFor analysis:");
        improvements.push("- Identify strengths and weaknesses");
        improvements.push("- Provide specific recommendations");
        improvements.push("- Support claims with reasoning");
    }
    
    return improvements.join('\n');
};

// Event listeners
document.addEventListener('DOMContentLoaded', () => {
    const optimizeBtn = document.getElementById('optimize-btn');
    const copyBtn = document.getElementById('copy-btn');
    const originalPromptInput = document.getElementById('original-prompt');
    const outputSection = document.getElementById('output-section');
    const optimizedResult = document.getElementById('optimized-result');
    const loading = document.getElementById('loading');

    optimizeBtn.addEventListener('click', () => {
        const originalPrompt = originalPromptInput.value;
        
        if (!originalPrompt || originalPrompt.trim().length < 5) {
            alert('Please enter a prompt (at least 5 characters)');
            return;
        }

        // Show loading
        outputSection.style.display = 'none';
        loading.style.display = 'block';

        // Simulate processing time
        setTimeout(() => {
            const optimized = optimizePrompt(originalPrompt);
            optimizedResult.textContent = optimized;
            
            loading.style.display = 'none';
            outputSection.style.display = 'block';
        }, 1500);
    });

    copyBtn.addEventListener('click', () => {
        const text = optimizedResult.textContent;
        navigator.clipboard.writeText(text).then(() => {
            const originalText = copyBtn.textContent;
            copyBtn.textContent = '✅ Copied!';
            setTimeout(() => {
                copyBtn.textContent = originalText;
            }, 2000);
        });
    });

    // Handle Enter key in textarea (Ctrl+Enter to optimize)
    originalPromptInput.addEventListener('keydown', (e) => {
        if (e.ctrlKey && e.key === 'Enter') {
            optimizeBtn.click();
        }
    });
});
