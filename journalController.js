const Journal = require("../models/Journal");
const analyzeLLM = require("../services/llmService");

exports.createEntry = async (req, res) => {
  try {

    const { userId, ambience, text } = req.body;

    const analysis = await analyzeLLM(text);

    console.log("LLM Response:", analysis);

    const entry = new Journal({
      userId,
      ambience,
      text,
      emotion: analysis?.emotion || "unknown",
      keywords: analysis?.keywords || [],
      summary: analysis?.summary || ""
    });

    await entry.save();

    res.json(entry);

  } catch (error) {

    console.error("Create Entry Error:", error);

    res.status(500).json({
      error: "Failed to create journal entry"
    });

  }
};

exports.getEntries = async(req,res)=>{

const entries = await Journal.find({
userId:req.params.userId
});

res.json(entries);

};

exports.analyzeText = async(req,res)=>{

const {text} = req.body;

const result = await analyzeLLM(text);

res.json(result);

};

exports.getInsights = async(req,res)=>{

const entries = await Journal.find({
userId:req.params.userId
});

const totalEntries = entries.length;

const emotionMap={};
const ambienceMap={};

entries.forEach(e=>{

emotionMap[e.emotion] =
(emotionMap[e.emotion]||0)+1;

ambienceMap[e.ambience] =
(ambienceMap[e.ambience]||0)+1;

});

const topEmotion =
Object.keys(emotionMap)
.sort((a,b)=>emotionMap[b]-emotionMap[a])[0];

const mostUsedAmbience =
Object.keys(ambienceMap)
.sort((a,b)=>ambienceMap[b]-ambienceMap[a])[0];

const recentKeywords =
entries.slice(-5)
.flatMap(e=>e.keywords || []);

res.json({
totalEntries,
topEmotion,
mostUsedAmbience,
recentKeywords
});

};