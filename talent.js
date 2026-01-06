
        // --- Updated Job Data with Cooler Titles ---
        const jobs = [
            { id: 1, title: "Lead Blockchain Engineer", category: "Engineering", location: "Remote Global", type: "Full-Time", salary: "$180k - $250k", tags: ["Web3", "Solidity"] },
            { id: 2, title: "Head of Product Design", category: "Product", location: "New York, NY", type: "Hybrid", salary: "$150k - $200k", tags: ["Figma", "Strategy"] },
            { id: 3, title: "Quantitative Analyst", category: "Finance", location: "Chicago, IL", type: "On-site", salary: "$200k+ Bonus", tags: ["Python", "Algo"] },
            { id: 4, title: "Full Stack AI Developer", category: "Engineering", location: "San Francisco, CA", type: "Full-Time", salary: "$160k - $210k", tags: ["React", "Python"] },
            { id: 5, title: "Growth Marketing Lead", category: "Product", location: "Remote US", type: "Contract", salary: "$90/hr", tags: ["B2B", "SaaS"] },
            { id: 6, title: "Cybersecurity Architect", category: "Engineering", location: "Austin, TX", type: "Full-Time", salary: "$170k - $220k", tags: ["Cloud", "SecOps"] }
        ];

        // --- Render Jobs (Dark Mode Version) ---
        const jobContainer = document.getElementById('job-container');

        function renderJobs(filter = 'all') {
            jobContainer.innerHTML = '';
            const filteredJobs = filter === 'all' ? jobs : jobs.filter(job => job.category === filter);

            filteredJobs.forEach(job => {
                // Create tags HTML
                const tagsHtml = job.tags.map(tag => `<span class="inline-block bg-gray-700 text-teal-400 text-xs px-2 py-1 rounded-md mr-2 mb-2">#${tag}</span>`).join('');

                const card = document.createElement('div');
                // Cooler dark card styling with hover glow
                card.className = "bg-gray-800 p-7 rounded-3xl border border-gray-700/50 flex flex-col justify-between hover:border-teal-500/50 hover:shadow-2xl hover:shadow-teal-500/20 transition-all duration-300 group";
                card.innerHTML = `
                    <div>
                        <div class="flex justify-between items-start mb-4">
                             <span class="text-xs font-bold bg-teal-500/10 text-teal-400 px-3 py-1 rounded-full uppercase tracking-wider">${job.category}</span>
                             <span class="text-gray-400 text-sm"><i class="fa-regular fa-clock mr-1"></i> ${job.type}</span>
                        </div>
                        <h3 class="text-xl font-bold text-white mt-2 group-hover:text-teal-400 transition">${job.title}</h3>
                         <div class="mt-4 mb-6 flex flex-wrap">
                            ${tagsHtml}
                        </div>
                        <div class="space-y-3 text-gray-400 text-sm">
                            <p class="flex items-center"><i class="fa-solid fa-location-dot w-6 text-gray-500"></i> ${job.location}</p>
                            <p class="flex items-center"><i class="fa-solid fa-sack-dollar w-6 text-gray-500"></i> <span class="text-gray-200 font-semibold">${job.salary}</span></p>
                        </div>
                    </div>
                    <button onclick="openModal('${job.title}')" class="mt-8 w-full py-3 bg-gray-900 border border-teal-500/30 text-teal-400 rounded-xl font-bold hover:bg-teal-500 hover:text-gray-900 transition duration-300 flex justify-center items-center">Apply Now <i class="fa-solid fa-chevron-right ml-2 text-sm opacity-0 group-hover:opacity-100 transition-all"></i></button>
                `;
                jobContainer.appendChild(card);
            });
        }

        function filterJobs(category) {
            renderJobs(category);
            // Update button styles for dark mode
            const buttons = document.querySelectorAll('.filter-btn');
            buttons.forEach(btn => {
                if(btn.innerText.includes(category) || (category === 'all' && btn.innerText.includes('All'))) {
                    btn.className = 'filter-btn active-filter px-6 py-2 rounded-full bg-teal-500 text-gray-900 font-bold text-sm transition-all shadow-lg shadow-teal-500/20';
                } else {
                    btn.className = 'filter-btn px-6 py-2 rounded-full bg-gray-700 text-gray-300 hover:bg-gray-600 text-sm transition-all';
                }
            });
        }

        // Initialize Jobs
        renderJobs();

        // --- Modal Logic (No changes needed to logic, just styling) ---
        const modal = document.getElementById('application-modal');
        const modalTitle = document.getElementById('modal-job-title');

        function openModal(jobTitle) {
            modalTitle.innerText = `Apply for: ${jobTitle}`;
            modal.classList.remove('hidden');
            modal.classList.add('flex');
            document.body.style.overflow = 'hidden'; // Prevent background scrolling
        }

        function closeModal() {
            modal.classList.add('hidden');
            modal.classList.remove('flex');
             document.body.style.overflow = 'auto';
        }

        function submitApplication(e) {
            e.preventDefault();
            const btn = e.target.querySelector('button[type="submit"]');
            const originalHTML = btn.innerHTML;
            btn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin mr-2"></i> Encrypting & Sending...';
            btn.disabled = true;
            
            setTimeout(() => {
                btn.innerHTML = '<i class="fa-solid fa-check mr-2"></i> Application Sent!';
                btn.classList.remove('from-teal-500', 'to-cyan-600');
                btn.classList.add('bg-green-500', 'text-white');
                
                setTimeout(() => {
                     closeModal();
                     e.target.reset();
                     // Reset button style
                     btn.disabled = false;
                     btn.innerHTML = originalHTML;
                     btn.classList.add('from-teal-500', 'to-cyan-600');
                     btn.classList.remove('bg-green-500');
                }, 1000);
            }, 2000);
        }

        // --- SMARTER CHATBOT LOGIC ---
        function toggleChat() {
            const chatWindow = document.getElementById('chat-window');
            chatWindow.classList.toggle('hidden');
            chatWindow.classList.toggle('chat-visible');
            if (chatWindow.classList.contains('chat-visible')) {
                document.getElementById('chat-input').focus();
            }
        }

        function handleChatEnter(e) {
            if (e.key === 'Enter') sendMessage();
        }

        // Helper for clickable suggestions
        function suggest(text) {
            document.getElementById('chat-input').value = text;
            sendMessage();
        }

        // 1. The Knowledge Base (Regex patterns mapping to responses)
        const botKnowledgeBase = [
            {
                pattern: /hi|hello|hey|greetings/i,
                response: "Hello! Welcome to Nexus Talent. How can I help you elevate your career today?"
            },
            {
                pattern: /apply|application|submit resume|how to/i,
                response: "Applying is simple. Browse the 'Opportunities' section, click 'Apply Now' on a role that fits, and submit your PDF resume via the secure form."
            },
            {
                pattern: /job|role|opening|position|work|hiring/i,
                response: "We are currently hiring for high-impact roles in Engineering, Product Design, and High Finance. You can see them in the 'Opportunities' section above."
            },
             {
                pattern: /salary|pay|compensation|how much/i,
                response: "We believe in transparency. Estimated salary ranges are listed directly on every job card based on market rates and experience level."
            },
            {
                pattern: /location|where are you|remote|office/i,
                response: "We have hubs in San Francisco, New York, and London, but many of our engineering roles offer Remote Global options."
            },
             {
                pattern: /contact|email|phone|support/i,
                response: "You can reach our talent team at hello@nexus.talent, or use the secure message form at the bottom of the page."
            },
             {
                pattern: /who are you|what is nexus/i,
                response: "Nexus Talent is a next-generation recruiting firm specializing in placing top-tier talent in cutting-edge tech and finance sectors."
            }
        ];

        // Default fallback response
        const defaultResponse = "I'm not sure I fully understand. Try asking about 'jobs', 'how to apply', or 'salary info'.";

        function sendMessage() {
            const input = document.getElementById('chat-input');
            const message = input.value.trim();
            const messageArea = document.getElementById('chat-messages');

            if (message) {
                // 1. Render User Message (Dark theme style)
                const userMsgContainer = document.createElement('div');
                userMsgContainer.className = "flex items-end justify-end ml-auto max-w-[85%]";
                userMsgContainer.innerHTML = `
                    <div class="bg-teal-600 text-white p-3 rounded-2xl rounded-br-none text-sm shadow-md">
                        ${message}
                    </div>
                `;
                messageArea.appendChild(userMsgContainer);
                input.value = '';
                messageArea.scrollTop = messageArea.scrollHeight;

                // 2. Simulate Bot Thinking Delay
                const thinkingMsg = document.createElement('div');
                thinkingMsg.className = "flex items-start fade-in mt-2";
                thinkingMsg.id = "bot-thinking";
                thinkingMsg.innerHTML = `
                     <div class="h-8 w-8 bg-gray-700 rounded-full flex items-center justify-center mr-2 flex-shrink-0 border border-gray-600">
                        <i class="fa-solid fa-robot text-teal-400 text-xs"></i>
                    </div>
                    <div class="bg-gray-700 border border-gray-600 p-3 rounded-2xl rounded-tl-none text-sm text-gray-400">
                        <i class="fa-solid fa-circle-notch fa-spin"></i> Processing...
                    </div>
                `;
                messageArea.appendChild(thinkingMsg);
                messageArea.scrollTop = messageArea.scrollHeight;


                setTimeout(() => {
                    // Remove thinking indicator
                    document.getElementById('bot-thinking').remove();

                    // 3. Determine Bot Response using Regex Knowledge Base
                    let replyText = defaultResponse;
                    for (const entry of botKnowledgeBase) {
                        if (entry.pattern.test(message)) {
                            replyText = entry.response;
                            break; 
                        }
                    }

                    // 4. Render Bot Message
                    const botMsgContainer = document.createElement('div');
                    botMsgContainer.className = "flex items-start fade-in";
                    botMsgContainer.innerHTML = `
                         <div class="h-8 w-8 bg-gray-700 rounded-full flex items-center justify-center mr-2 flex-shrink-0 border border-gray-600">
                            <i class="fa-solid fa-robot text-teal-400 text-xs"></i>
                        </div>
                        <div class="bg-gray-700 border border-gray-600 text-gray-200 p-3 rounded-2xl rounded-tl-none text-sm shadow-sm">
                            ${replyText}
                        </div>
                    `;
                    
                    messageArea.appendChild(botMsgContainer);
                    messageArea.scrollTop = messageArea.scrollHeight;
                }, 1200); // 1.2 second delay for realism
            }
        }
    