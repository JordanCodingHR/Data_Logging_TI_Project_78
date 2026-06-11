
This system contains the experimental environment for the experimental part of the research about efficient real-time data delivery techniques.

In order to run the experiments follow the following steps for windows:

- Download the docker desktop program, which can be done here: https://docs.docker.com/desktop/setup/install/windows-install/ 
- When docker desktop is installed open the program. 
- Open powershell on windows and navigate to the directory containing this README (.../Appendix_A)
- Run the following commands: 
    - npm install
    - npm install axios
    - npm install eventsource
    - npm install express
    - npm install ws
- This command will install the needed Node.js modules
- After Node.js is done installing run the following command: docker compose up
- In powershell the experiments will run sequentially, this takes around 1 hour and 38 minutes.
- When the experiment is done, the results will be saved in .txt files in the directory ./logs
